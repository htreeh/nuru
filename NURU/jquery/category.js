$(document).ready(function() {
    // 상품 데이터
    let products = [];

    // 상품별 카테고리 지정
    const productCategories = {
        1:  { main: "TOP", sub: "티셔츠" },
        5:  { main: "TOP", sub: "블라우스" },
        9:  { main: "TOP", sub: "민소매" },
        10: { main: "TOP", sub: "니트탑" },
        17: { main: "TOP", sub: "셔츠" },
        8:  { main: "TOP", sub: "원피스" },

        11: { main: "BOTTOM", sub: "와이드 팬츠" },
        14: { main: "BOTTOM", sub: "롱 스커트" },
        15: { main: "BOTTOM", sub: "미니 스커트" },
        16: { main: "BOTTOM", sub: "부츠컷 팬츠" },
        18: { main: "BOTTOM", sub: "미니 스커트" },
        13: { main: "BOTTOM", sub: "점프수트" },

        2:  { main: "OUTER", sub: "자켓" },
        3:  { main: "OUTER", sub: "코트" },
        4:  { main: "OUTER", sub: "자켓" },
        6:  { main: "OUTER", sub: "가디건" },
        7:  { main: "OUTER", sub: "자켓" },
        12: { main: "OUTER", sub: "패딩" }
    };

    // URL 파라미터 파싱
    const urlParams = new URLSearchParams(window.location.search);
    const mainCategory = urlParams.get('main');
    const subCategory = urlParams.get('sub');
    const searchQuery = urlParams.get('search');
    const collection = urlParams.get('collection');

    // 카테고리별 세부 항목 정의
    const subCategories = {
        'BEST': ['와이드 팬츠', '부츠컷 팬츠', '코트'],
        'NEW': ['자켓', '롱 스커트'],
        'MADE': ['셔츠', '가디건'],
        'SALE': ['미니 스커트', '민소매'],

        'TOP': ['셔츠', '티셔츠', '블라우스', '민소매', '니트탑', '원피스'],
        'BOTTOM': ['와이드 팬츠', '부츠컷 팬츠', '미니 스커트', '롱 스커트', '점프수트'],
        'OUTER': ['자켓', '코트', '패딩', '가디건']
    };

    // PDP01~18 상품 정보 자동 수집
    async function loadProducts() {
        const productList = [];

        for (let id = 1; id <= 18; id++) {
            const page = `pdp${String(id).padStart(2, '0')}.html`;
            
            try {
                const category = productCategories[id];

                if (!category) {
                    throw new Error(`${page}의 카테고리 정보가 없습니다.`);
                }
                
                const response = await fetch(page);

                if (!response.ok) {
                    throw new Error(`${page} 불러오기 실패`);
                }

                const html = await response.text();
                const parser = new DOMParser();
                const doc = parser.parseFromString(html, 'text/html');

                const detail = doc.querySelector('.product-detail');

                if (!detail) {
                    throw new Error(`${page}에서 상품 정보를 찾을 수 없습니다.`);
                }

                const getPrice = value =>
                    parseInt((value || '').replace(/[^\d]/g, ''), 10) || 0;

                productList.push({
                    id: id,
                    brand: detail.dataset.brand,
                    name: detail.dataset.name,
                    price: getPrice(detail.dataset.price),
                    oldPrice: getPrice(detail.dataset.old),
                    main: category.main,
                    sub: category.sub,
                    img: new URL(detail.dataset.img, new URL(page, location.href)).href,
                    link: detail.dataset.link || page,
                    colors: (detail.dataset.colors || '')
                        .split(',')
                        .filter(Boolean)
                });

            } catch (error) {
                console.error(error);
            }
        }

        products = productList;
    }

    // 세부 카테고리 필터 렌더링
    function renderSubFilter(mainCat) {
        const subFilterList = $('#sub-filter-list');
        subFilterList.empty();

        // 전체 선택 시 TOP → BOTTOM → OUTER 순서로 표시
        const categories = mainCat
            ? (subCategories[mainCat] || [])
            : [
                ...new Set([
                    ...subCategories['TOP'],
                    ...subCategories['BOTTOM'],
                    ...subCategories['OUTER']
                ])
            ];

        categories.forEach(sub => {
            const query = new URLSearchParams();
                if (mainCat) {
                    query.set('main', mainCat);
                }

                query.set('sub', sub);

                const link = $('<a>')
                    .attr('href', `category.html?${query.toString()}`)
                .attr('data-sub', sub)
                .text(sub)
                .addClass('filter-link');

            if (subCategory === sub) {
                link.addClass('active');
            }

            const li = $('<li>').append(link);
            subFilterList.append(li);
        });
    }

    // 세부 카테고리 열기 / 닫기
    $('#sub-filter-toggle').on('click', function() {
        const list = $('#sub-filter-list');
        const isOpen = $(this).attr('aria-expanded') === 'true';

        $(this).attr('aria-expanded', String(!isOpen));
        $(this).attr(
            'aria-label',
            isOpen ? '세부 카테고리 열기' : '세부 카테고리 닫기'
        );

        list.prop('hidden', isOpen);
    });

    // 메인 카테고리 필터 활성화
    function updateMainFilter(mainCat) {
        // 기존 선택 표시 제거
        $('.filter-link[data-category]').removeClass('active');

        if (mainCat) {
            // BEST / NEW / MADE / SALE / TOP / BOTTOM / OUTER 선택
            $('.filter-link[data-category="' + mainCat + '"]').addClass('active');
        } else if (!subCategory && !searchQuery && !collection) {
            // 별도 필터나 검색이 없는 전체 상품 페이지
            $('.filter-link[data-category="all"]').addClass('active');
        }
    }

    // 메인 메뉴의 짧은 분류명을 PDP 분류명으로 변환
    function normalizeSubCategory(sub) {
        const categoryMap = {
            '브라탑': '니트탑',
            '와이드': '와이드 팬츠',
            '부츠컷': '부츠컷 팬츠',
            '미니스커트': '미니 스커트',
            '롱스커트': '롱 스커트'
        };

        return categoryMap[sub] || sub;
    }

    // 상품 필터링
    function filterProducts() {
        let filtered = products;

        // 메인 배너별 상품 필터
        if (collection === 'banner01') {
            return filtered.filter(p => [6].includes(p.id));
        }

        if (collection === 'banner02') {
            return filtered.filter(p => [3, 9].includes(p.id));
        }

        if (collection === 'banner03') {
            return filtered.filter(p => [7, 10].includes(p.id));
        }

        if (mainCategory) {
            // BEST / NEW / MADE / SALE은 세부 카테고리 기준으로 상품 분류
            if (['BEST', 'NEW', 'MADE', 'SALE'].includes(mainCategory)) {
                const targetSubs = subCategories[mainCategory] || [];

                filtered = filtered.filter(p => targetSubs.includes(p.sub));
            } else {
                // TOP / BOTTOM / OUTER는 기존 메인 카테고리 기준 유지
                filtered = filtered.filter(p => p.main === mainCategory);
            }
        }

        if (subCategory) {
            const targetSub = normalizeSubCategory(subCategory);

            filtered = filtered.filter(p => p.sub === targetSub);
        }

        if (searchQuery) {
            const query = searchQuery.toLowerCase();

            filtered = filtered.filter(p =>
                (p.name || '').toLowerCase().includes(query) ||
                (p.brand || '').toLowerCase().includes(query) ||
                p.main.toLowerCase().includes(query) ||
                p.sub.toLowerCase().includes(query)
            );
        }

        return filtered;
    }

        // 상품 렌더링
    function renderProducts(productList) {
        const grid = $('#product-grid');
        grid.empty();

        if (productList.length === 0) {
            $('#no-results').removeAttr('hidden');
            $('#category-count').text('총 0개');
            return;
        }

        $('#no-results').attr('hidden', true);
        $('#category-count').text(`총 ${productList.length}개`);

        productList.forEach(product => {
            const priceHtml = product.oldPrice
                ? `<span class="old">${product.oldPrice.toLocaleString()}원</span>
                <span class="current">${product.price.toLocaleString()}원</span>`
                : `<span class="current">${product.price.toLocaleString()}원</span>`;

            const colorsHtml = (product.colors || [])
                .map(color => `<span style="background-color: ${color};"></span>`)
                .join('');

            const item = $(`
                <li class="product-item">
                    <a href="${product.link}">
                        <img src="${product.img}" alt="${product.name}">
                        <div class="product-info">
                            <p class="product-brand">${product.brand || ''}</p>
                            <div class="product-colors">${colorsHtml}</div>
                            <p class="product-name">${product.name}</p>
                            <div class="product-price">${priceHtml}</div>
                        </div>
                    </a>
                </li>
            `);

            grid.append(item);
        });
    }

    
    function updateTitle() {
    const title = $('#category-title');

    if (collection && ['banner01', 'banner02', 'banner03'].includes(collection)) {
    title.text('CURATED PICK');
        } else if (mainCategory && subCategory) {
            const targetSub = normalizeSubCategory(subCategory);

            title.html(`
                <a class="category-crumb-link"
                href="category.html?main=${encodeURIComponent(mainCategory)}">
                    ${mainCategory}
                </a>
                <span class="category-crumb-separator">&gt;</span>
                <span class="category-crumb-current">${targetSub}</span>
            `);
        } else if (mainCategory) {
            title.html(`
                <span class="category-crumb-current">${mainCategory}</span>
            `);
        } else if (searchQuery) {
            title.text(`"${searchQuery}" 검색 결과`);
        } else {
            title.text('전체 상품');
        }
    }


    // 검색 기능
    $('#category-search').on('keypress', function(e) {
        if (e.which === 13) {
            const query = $(this).val().trim();
            if (query) {
                window.location.href = `category.html?search=${encodeURIComponent(query)}`;
            }
        }
    });

    // 정렬 기능
    $('#sort-select').on('change', function() {
        const sortType = $(this).val();
        let filtered = filterProducts();

        switch(sortType) {
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'popular':
                // 인기순 로직 (필요시 구현)
                break;
            case 'newest':
            default:
                // 최신순 (기본)
                break;
        }

        renderProducts(filtered);
    });

    // 초기화
    if (searchQuery) {
        $('#category-search').val(searchQuery);
    }

    updateMainFilter(mainCategory);
    renderSubFilter(mainCategory);
    updateTitle();
    
    // 세부 카테고리 선택 후에도 목록 펼쳐두기
    if (subCategory) {
        $('#sub-filter-list').prop('hidden', false);
        $('#sub-filter-toggle').attr({
            'aria-expanded': 'true',
            'aria-label': '세부 카테고리 닫기'
        });
    }

    // 상품 정보를 모두 불러온 후 화면 출력
    loadProducts().then(function() {
        renderProducts(filterProducts());
        $('#category-count').text(`총 ${filterProducts().length}개`);
    });
});