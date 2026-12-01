
$(function(){

    // =====================================================
    // TOP BANNER TEXT ROTATION
    // =====================================================
    let bannerTexts = $('.banner-text');
    let currentBannerIndex = 0;

    function rotateBanner() {
        bannerTexts.removeClass('active');
        bannerTexts.eq(currentBannerIndex).addClass('active');
        currentBannerIndex = (currentBannerIndex + 1) % bannerTexts.length;
    }

    if (bannerTexts.length > 0) {
        rotateBanner();
        setInterval(rotateBanner, 3000);
    }


    // =====================================================
    // HEADER SCROLL EFFECT
    // =====================================================
    let header = $('#header');
    let slider = $('#slider');
    let subM = $('#sub-m');

    function updateHeaderOnScroll() {
        let scrollTop = $(window).scrollTop();

        let sliderBottom = slider.length > 0
            ? slider.offset().top + slider.outerHeight()
            : 0;

        if (scrollTop >= sliderBottom) {
            header.addClass('fixed');
        } else {
            header.removeClass('fixed');
        }

        if (slider.length > 0 && subM.length > 0) {
            if (scrollTop < sliderBottom - 200) {
                subM.css('opacity', '0');
            } else {
                subM.css('opacity', '1');
            }
        }
    }

    $(window).on('scroll resize', updateHeaderOnScroll);
    updateHeaderOnScroll();


    // =====================================================
    // MAIN SLIDER
    // =====================================================
    let mainSlider = document.getElementById('slider');

    if (mainSlider) {
        let track = mainSlider.querySelector('.slider-track');
        let slides = Array.from(mainSlider.querySelectorAll('.slider-slide'));
        let dots = Array.from(mainSlider.querySelectorAll('.slider-dot'));
        let previous = mainSlider.querySelector('.slider-prev');
        let next = mainSlider.querySelector('.slider-next');

        let currentSlide = 0;
        let autoplayTimer;
        let reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (track && slides.length > 0) {

            function showSlide(index) {
                currentSlide = (index + slides.length) % slides.length;
                track.style.transform = 'translateX(-' + currentSlide * 100 + '%)';

                slides.forEach(function(slide, slideIndex){
                    let isActive = slideIndex === currentSlide;
                    slide.classList.toggle('is-active', isActive);
                    slide.setAttribute('aria-hidden', String(!isActive));
                });

                dots.forEach(function(dot, dotIndex){
                    let isActive = dotIndex === currentSlide;
                    dot.classList.toggle('is-active', isActive);
                    dot.setAttribute('aria-pressed', String(isActive));
                });
            }

            function stopAutoplay() {
                window.clearInterval(autoplayTimer);
            }

            function startAutoplay() {
                stopAutoplay();

                if (
                    reduceMotion ||
                    slides.length <= 1 ||
                    mainSlider.matches(':hover') ||
                    mainSlider.contains(document.activeElement)
                ) {
                    return;
                }

                autoplayTimer = window.setInterval(function(){
                    showSlide(currentSlide + 1);
                }, 5000);
            }

            if (previous) {
                previous.addEventListener('click', function(){
                    showSlide(currentSlide - 1);
                    startAutoplay();
                });
            }

            if (next) {
                next.addEventListener('click', function(){
                    showSlide(currentSlide + 1);
                    startAutoplay();
                });
            }

            dots.forEach(function(dot, index){
                dot.addEventListener('click', function(){
                    showSlide(index);
                    startAutoplay();
                });
            });

            mainSlider.addEventListener('mouseenter', stopAutoplay);
            mainSlider.addEventListener('mouseleave', startAutoplay);
            mainSlider.addEventListener('focusin', stopAutoplay);

            mainSlider.addEventListener('focusout', function(event){
                if (!mainSlider.contains(event.relatedTarget)) {
                    startAutoplay();
                }
            });

            showSlide(0);
            startAutoplay();
        }
    }


    // =====================================================
    // CURATED TAB 기본 설정
    // =====================================================
    let tabbtn = $('.title-curated > h2 > button');
    let tabcon = $('.curated-contents > div');

    tabcon.hide().eq(0).show();

    // 찜 연동용 ID 정리
    document.querySelectorAll('.curated-contents li[data-img]').forEach(function(item) {
        let match = (item.dataset.img || '').match(/\/sum(\d+)\.jpg$/);

        if (match) {
            item.dataset.id = 'sum' + match[1];
        }
    });


    // =====================================================
    // CURATED 상품 불러오기 및 무한 순환 캐러셀
    // =====================================================
    async function loadCuratedProducts() {
        const curatedPaths = [
            ['pdp18.html', 'pdp17.html', 'pdp16.html', 'pdp15.html', 'pdp14.html', 'pdp13.html'],
            ['pdp12.html', 'pdp11.html', 'pdp10.html', 'pdp09.html', 'pdp08.html', 'pdp07.html'],
            ['pdp06.html', 'pdp05.html', 'pdp04.html', 'pdp03.html', 'pdp02.html', 'pdp01.html']
        ];

        async function getCuratedProduct(path) {
            try {
                const response = await fetch(path);

                if (!response.ok) {
                    throw new Error(path + ' 파일을 불러오지 못했습니다.');
                }

                const html = await response.text();
                const doc = new DOMParser().parseFromString(html, 'text/html');
                const pdp = doc.querySelector('.product-detail');

                if (!pdp) {
                    throw new Error(path + '에서 상품 정보를 찾지 못했습니다.');
                }

                return {
                    id: pdp.dataset.id,
                    brand: pdp.dataset.brand,
                    name: pdp.dataset.name,
                    oldPrice: pdp.dataset.old,
                    price: pdp.dataset.price,
                    image: pdp.dataset.img,
                    link: pdp.dataset.link || path,
                    colors: (pdp.dataset.colors || '').split(',').filter(Boolean)
                };

            } catch (error) {
                console.error(error);
                return null;
            }
        }

        function createCuratedCard(product, cardIndex) {
            const item = document.createElement('li');

            item.dataset.id = product.id;
            item.dataset.brand = product.brand;
            item.dataset.name = product.name;
            item.dataset.old = product.oldPrice;
            item.dataset.price = product.price;
            item.dataset.img = product.image;
            item.dataset.link = product.link;
            item.dataset.colors = product.colors.join(',');

            const photo = document.createElement('div');
            photo.className = 'curated-photo';

            const link = document.createElement('a');
            link.href = product.link;
            link.className = 'c-sum';

            const image = document.createElement('img');
            image.src = product.image;
            image.alt = product.name;
            image.loading = 'lazy';
            link.appendChild(image);

            const favorite = document.createElement('button');
            favorite.type = 'button';
            favorite.className = 'c-like like-btn';
            favorite.setAttribute('aria-label', '찜하기');
            favorite.dataset.likeKey = 'main:curated:' + product.id + ':' + cardIndex;

            photo.append(link, favorite);

            const swatches = document.createElement('div');
            swatches.className = 'color-swatches';
            swatches.setAttribute('aria-label', '상품 색상');

            product.colors.forEach(function(color, index) {
                const chip = document.createElement('span');
                chip.className = 'color-chip';
                chip.dataset.color = index + 1;
                chip.style.backgroundColor = color;
                chip.title = '컬러 ' + (index + 1);
                swatches.appendChild(chip);
            });

            const brand = document.createElement('span');
            brand.className = 'curated-brand';
            brand.textContent = product.brand;

            const name = document.createElement('span');
            name.textContent = product.name;

            const priceBreak = document.createElement('br');

            const oldPrice = document.createElement('span');
            oldPrice.className = 's-before';
            oldPrice.textContent = product.oldPrice;

            const price = document.createElement('span');
            price.className = 's-after';
            price.textContent = product.price;

            item.append(
                photo,
                brand,
                swatches,
                name,
                priceBreak,
                oldPrice,
                price
            );

            return item;
        }

        function setupCuratedCarousel(list) {
            const originalCards = Array.from(list.children);

            if (originalCards.length < 2) return;

            const cloneCount = 4;

            const prevClones = originalCards
                .slice(-cloneCount)
                .map(card => card.cloneNode(true));

            const nextClones = originalCards
                .slice(0, cloneCount)
                .map(card => card.cloneNode(true));

            prevClones.forEach(function(card) {
                list.prepend(card);
            });

            nextClones.forEach(function(card) {
                list.append(card);
            });

            list.classList.add('carousel-track');
            $(list).wrap('<div class="carousel-viewport"></div>');

            const viewport = list.parentElement;

            const controls = document.createElement('div');
            controls.className = 'carousel-controls';
            controls.innerHTML = `
                <button type="button" class="carousel-prev" aria-label="이전 상품">‹</button>
                <button type="button" class="carousel-next" aria-label="다음 상품">›</button>
            `;

            $(viewport).before(controls);

            const previous = controls.querySelector('.carousel-prev');
            const next = controls.querySelector('.carousel-next');

            let currentIndex = 0;
            let moving = false;

            function getStep() {
                const card = list.querySelector('li');

                if (!card) return 0;

                const cardWidth = card.getBoundingClientRect().width;
                const gap = parseFloat(getComputedStyle(list).gap) || 0;

                return cardWidth + gap;
            }

            function setPosition() {
                const step = getStep();

                if (step <= 0) return;

                viewport.scrollLeft = step * cloneCount;
            }

            function move(direction) {
                if (moving) return;

                const step = getStep();

                if (step <= 0) return;

                moving = true;
                currentIndex += direction;

                const target = step * (cloneCount + currentIndex);

                $(viewport).stop(true).animate({
                    scrollLeft: target
                }, 350, function() {

                    if (currentIndex >= originalCards.length) {
                        currentIndex = 0;
                        viewport.scrollLeft = step * cloneCount;
                    }

                    if (currentIndex < 0) {
                        currentIndex = originalCards.length - 1;
                        viewport.scrollLeft = step * (cloneCount + currentIndex);
                    }

                    moving = false;
                });
            }

            previous.addEventListener('click', function() {
                move(-1);
            });

            next.addEventListener('click', function() {
                move(1);
            });

            $(viewport).on('carousel:refresh', setPosition);
            $(window).on('resize', setPosition);

            setPosition();
        }

        const panels = document.querySelectorAll('.curated-contents > div');

        for (let i = 0; i < curatedPaths.length; i++) {
            const list = panels[i]?.querySelector('ul');

            if (!list) continue;

            const products = await Promise.all(
                curatedPaths[i].map(getCuratedProduct)
            );

            products.forEach(function(product, index) {
                if (product) {
                    list.appendChild(createCuratedCard(product, index));
                }
            });

            setupCuratedCarousel(list);
        }

        if (window.NuruLike) {
            window.NuruLike.refresh();
        }
    }

    loadCuratedProducts();


    // =====================================================
    // TYPING LINE
    // =====================================================
    let typingLine = document.querySelector('.typing-line');

    if (typingLine && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        let phrases = [
            'Slowly and leisurely through the busy routine,\ngently filling your space like a quiet warmth.',
            'Finding soft moments of calm in the gentle rhythm of your everyday.',
            'A quiet touch of comfort, wrapping your days in effortless grace.',
            'Tracing the slow days of warmth, making every ordinary space feel like home.'
        ];

        let phraseIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        typingLine.textContent = '';
        typingLine.classList.add('is-typing');

        function rotatePhrase() {
            let phrase = phrases[phraseIndex];

            if (deleting) {
                characterIndex--;
                typingLine.textContent = phrase.slice(0, characterIndex);
            } else {
                characterIndex++;
                typingLine.textContent = phrase.slice(0, characterIndex);
            }

            if (!deleting && characterIndex === phrase.length) {
                deleting = true;
                setTimeout(rotatePhrase, 4000);
                return;
            }

            if (deleting && characterIndex === 0) {
                deleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                setTimeout(rotatePhrase, 500);
                return;
            }

            setTimeout(rotatePhrase, deleting ? 30 : 65);
        }

        rotatePhrase();
    }


    // =====================================================
    // CATALOG PRODUCTS
    // =====================================================
    let catalogProducts = [
        { id: 'sum01', image: 'sum01.jpg', brand: 'NOUVO', name: '무드 데님 믹스 패딩 자켓', oldPrice: '128,000원', price: '109,000원', colors: ['#E6E6E6', '#6F7A72', '#697883'] },
        { id: 'sum02', image: 'sum02.jpg', brand: 'THESCENTO', name: '클래식 트위드 싱글 자켓', oldPrice: '98,000원', price: '84,000원', colors: ['#EAE2DF', '#554435', '#373737'] },
        { id: 'sum03', image: 'sum03.jpg', brand: 'CLOVERD', name: '루즈핏 빈티지 레더 자켓', oldPrice: '142,000원', price: '119,000원', colors: ['#343434'] },
        { id: 'sum04', image: 'sum04.jpg', brand: 'UNIQUEMENT', name: '소프트 케이블 터틀넥 니트', oldPrice: '57,000원', price: '48,500원', colors: ['#CFD8C9', '#7A756F', '#6A8270'] }
    ];


    // =====================================================
    // PDP 파일에서 상품 정보를 가져와 카테고리별 상품 카드 생성
    // =====================================================
    async function loadCatalogProducts() {
        const catalogPaths = [
            ['pdp01.html', 'pdp05.html', 'pdp09.html', 'pdp10.html', 'pdp17.html', 'pdp08.html'],
            ['pdp11.html', 'pdp14.html', 'pdp15.html', 'pdp16.html', 'pdp18.html', 'pdp13.html'],
            ['pdp02.html', 'pdp03.html', 'pdp04.html', 'pdp06.html', 'pdp07.html', 'pdp12.html']
        ];

        const lists = document.querySelectorAll('.catalog-grid');

        async function getProduct(path) {
            try {
                const response = await fetch(path);

                if (!response.ok) {
                    throw new Error(path + ' 파일을 불러오지 못했습니다.');
                }

                const html = await response.text();
                const doc = new DOMParser().parseFromString(html, 'text/html');
                const pdp = doc.querySelector('.product-detail');

                if (!pdp) {
                    throw new Error(path + '에서 상품 정보를 찾지 못했습니다.');
                }

                return {
                    id: pdp.dataset.id,
                    brand: pdp.dataset.brand,
                    name: pdp.dataset.name,
                    oldPrice: pdp.dataset.old,
                    price: pdp.dataset.price,
                    image: pdp.dataset.img,
                    link: pdp.dataset.link || path,
                    colors: (pdp.dataset.colors || '').split(',').filter(Boolean)
                };

            } catch (error) {
                console.error(error);
                return null;
            }
        }

        function createProductCard(product, cardIndex) {
            const item = document.createElement('li');
            item.className = 'catalog-item';

            item.dataset.id = product.id;
            item.dataset.brand = product.brand;
            item.dataset.name = product.name;
            item.dataset.old = product.oldPrice;
            item.dataset.price = product.price;
            item.dataset.img = product.image;
            item.dataset.link = product.link;
            item.dataset.colors = product.colors.join(',');

            const photo = document.createElement('div');
            photo.className = 'catalog-photo';

            const image = document.createElement('img');
            image.src = product.image;
            image.alt = product.name;
            image.loading = 'lazy';
            photo.appendChild(image);

            const favorite = document.createElement('button');
            favorite.type = 'button';
            favorite.className = 'catalog-favorite like-btn';
            favorite.setAttribute('aria-label', '찜하기');
            favorite.dataset.likeKey = 'main:catalog:' + product.id + ':' + cardIndex;
            photo.appendChild(favorite);

            const brand = document.createElement('span');
            brand.className = 'catalog-brand';
            brand.textContent = product.brand;

            const colors = document.createElement('div');
            colors.className = 'catalog-swatches';

            product.colors.forEach(function(color) {
                const swatch = document.createElement('span');
                swatch.style.backgroundColor = color;
                colors.appendChild(swatch);
            });

            const name = document.createElement('span');
            name.className = 'catalog-name';
            name.textContent = product.name;

            const price = document.createElement('span');
            price.className = 'catalog-price';
            price.innerHTML = '<s>' + product.oldPrice + '</s> ' + product.price;

            item.append(photo, brand, colors, name, price);

            item.addEventListener('click', function(event) {
                if (event.target.closest('button')) return;
                window.location.href = product.link;
            });

            return item;
        }

        for (let categoryIndex = 0; categoryIndex < catalogPaths.length; categoryIndex++) {
            const list = lists[categoryIndex];

            if (!list) continue;

            list.innerHTML = '';

            const products = await Promise.all(
                catalogPaths[categoryIndex].map(getProduct)
            );

            products.forEach(function(product, index) {
                if (!product) return;
                list.appendChild(createProductCard(product, index));
            });
        }

        if (window.NuruLike) {
            window.NuruLike.refresh();
        }

        catalogProducts = await Promise.all(
            Array.from({ length: 18 }, function(_, index) {
                return getProduct('pdp' + String(index + 1).padStart(2, '0') + '.html');
            })
        );

        catalogProducts = catalogProducts.filter(Boolean);

        if (window.renderLookbook) {
            window.renderLookbook();
        }
        window.catalogProducts = catalogProducts;
    }

    loadCatalogProducts();


    // =====================================================
    // REVIEW CAROUSEL
    // =====================================================
    let reviewCarousel = document.querySelector('.review-carousel');

    if (reviewCarousel) {

        function removeReviewPostIndicators() {
            reviewCarousel.querySelectorAll('.post-indicator')
                .forEach(function(icon) {
                    icon.remove();
                });
        }

        removeReviewPostIndicators();

        const reviewObserver = new MutationObserver(removeReviewPostIndicators);

        reviewObserver.observe(reviewCarousel, {
            childList: true,
            subtree: true
        });

        let reviewViewport = reviewCarousel.querySelector('.review-viewport');
        let reviewTrack = reviewCarousel.querySelector('.review-grid');

        if (reviewViewport && reviewTrack) {

            const reviewData = [
                {
                    pdp: '02',
                    title: '옷 너무 귀여워요ㅠㅠ',
                    excerpt: '색이 많이 진할까봐 걱정했는데 생각보다 괜찮고 기장도 딱 예쁩니다 잘 입을게요!',
                    photos: ['./img/pdp02/rm-sum01.jpg', './img/pdp02/rm-sum02.jpg']
                },
                {
                    pdp: '03',
                    title: '색깔 완전 예뻐요',
                    excerpt: '화면이랑 실물이랑 똑같아요! 촉감도 부들부들해서 다른 컬러도 살까 고민 중입니다!',
                    photos: ['./img/pdp03/rm-sum01.jpg', './img/pdp03/rm-sum04.jpg']
                },
                {
                    pdp: '04',
                    title: '옷 너무 시크하고 예쁜데요?',
                    excerpt: '휘뚜루 마뚜루 입기도 힙하고요',
                    photos: ['./img/pdp04/rm-sum01.jpg', './img/pdp04/rm-sum02.jpg']
                },
                {
                    pdp: '07',
                    title: '입고 나가면 많이 튈까봐 걱정했는데',
                    excerpt: '아니네요 너무 예뻐요',
                    photos: ['./img/pdp07/rm-sum01.jpg', './img/pdp07/rm-sum02.jpg']
                },
                {
                    pdp: '15',
                    title: '가죽자켓에 매칭하려고 샀는데',
                    excerpt: '미니하고 이쁜데요?',
                    photos: ['./img/pdp15/rm-sum01.jpg', './img/pdp15/rm-sum02.jpg']
                },
                {
                    pdp: '16',
                    title: '각선미 너무 예쁜데요?',
                    excerpt: '강제 여리여리 동참이에요',
                    photos: ['./img/pdp16/rm-sum01.jpg', './img/pdp16/rm-sum02.jpg']
                },
                {
                    pdp: '18',
                    title: '핏 되게 예뻐요',
                    excerpt: '부해보이는걸 덜어줘요',
                    photos: ['./img/pdp18/rm-sum01.jpg', './img/pdp18/rm-sum02.jpg']
                }
            ];

            let reviewCards = Array.from(reviewTrack.children);

            if (reviewCards.length >= 4) {

                for (let i = reviewCards.length; i < reviewData.length; i++) {
                    let template = reviewCards[i % 4];
                    reviewTrack.appendChild(template.cloneNode(true));
                }

                let originalCards = Array.from(reviewTrack.children)
                    .slice(0, reviewData.length);

                reviewData.forEach(function(review, index) {
                    let card = originalCards[index];

                    if (!card) return;

                    card.dataset.reviewPdp = review.pdp;

                    let mainImage = card.querySelector('.review-photo img');

                    if (mainImage) {
                        mainImage.src = review.photos[0];
                        mainImage.alt = 'PDP' + review.pdp + ' 고객 리뷰 사진';
                    }

                    let smallImages = Array.from(
                        card.querySelectorAll('.review-products img')
                    );

                    if (smallImages.length >= 2) {
                        smallImages[0].src = review.photos[1] || review.photos[0];
                        smallImages[1].src = review.photos[2] || review.photos[0];

                        smallImages.forEach(function(image) {
                            image.alt = 'PDP' + review.pdp + ' 리뷰 사진';
                            image.style.display = '';
                        });

                        if (smallImages[2]) {
                            smallImages[2].style.display = 'none';
                        }
                    }

                    let moreCount = Math.max(0, review.photos.length - 2);
                    let moreLabel = card.querySelector('.review-products span');

                    if (moreLabel) {
                        moreLabel.textContent = '+' + moreCount;
                    }

                    let title = card.querySelector('.review-title');
                    let excerpt = card.querySelector('.review-excerpt');

                    if (title) title.textContent = review.title;
                    if (excerpt) excerpt.textContent = review.excerpt;

                    card.style.cursor = 'pointer';
                    card.setAttribute('role', 'link');
                    card.setAttribute('tabindex', '0');
                    card.setAttribute('aria-label', 'PDP' + review.pdp + ' 상품 리뷰 보기');
                });

                // 각 PDP에서 브랜드명 가져오기
                Promise.all(
                    reviewData.map(async function(review) {
                        try {
                            let response = await fetch('pdp' + review.pdp + '.html');

                            if (!response.ok) {
                                throw new Error('PDP' + review.pdp + ' 로드 실패');
                            }

                            let html = await response.text();
                            let doc = new DOMParser().parseFromString(html, 'text/html');
                            let pdp = doc.querySelector('.product-detail');

                            return {
                                pdp: review.pdp,
                                brand: pdp ? pdp.dataset.brand || '' : ''
                            };

                        } catch (error) {
                            console.error('리뷰 상품 정보:', error);

                            return {
                                pdp: review.pdp,
                                brand: ''
                            };
                        }
                    })
                ).then(function(brands) {
                    brands.forEach(function(item) {
                        let card = originalCards.find(function(card) {
                            return card.dataset.reviewPdp === item.pdp;
                        });

                        if (!card) return;

                        let brandElement = card.querySelector('.review-brand');

                        if (brandElement && item.brand) {
                            brandElement.textContent = '스타일 BY ' + item.brand;
                        }
                    });
                });

                reviewTrack.addEventListener('click', function(event) {
                    let card = event.target.closest('.review-item');

                    if (!card || !reviewTrack.contains(card)) return;

                    let pdp = card.dataset.reviewPdp;

                    if (pdp) {
                        window.location.href = 'pdp' + pdp + '.html';
                    }
                });

                reviewTrack.addEventListener('keydown', function(event) {
                    let card = event.target.closest('.review-item');

                    if (!card || !card.dataset.reviewPdp) return;

                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        window.location.href = 'pdp' + card.dataset.reviewPdp + '.html';
                    }
                });

                let originalCount = originalCards.length;
                let currentIndex = 0;
                let timer = null;
                let resizeTimer = null;
                let isPaused = false;
                let visibleCount = 3;

                function getVisibleCount() {
                    return window.innerWidth <= 600 ? 2 : 3;
                }

                function setPosition(animate) {
                    let firstCard = reviewTrack.querySelector('.review-item');

                    if (!firstCard) return;

                    let cardWidth = firstCard.getBoundingClientRect().width;
                    let gap = parseFloat(getComputedStyle(reviewTrack).gap) || 0;
                    let moveDistance = cardWidth + gap;

                    reviewTrack.style.transition = animate ? '' : 'none';
                    reviewTrack.style.transform =
                        'translateX(-' + (currentIndex * moveDistance) + 'px)';
                }

                function startReviewAutoPlay() {
                    clearInterval(timer);

                    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                        return;
                    }

                    timer = setInterval(function() {
                        if (!isPaused) {
                            moveReview();
                        }
                    }, 3000);
                }

                function moveReview() {
                    if (isPaused) return;

                    currentIndex++;
                    setPosition(true);
                }

                function rebuildReviewCarousel() {
                    clearInterval(timer);

                    visibleCount = getVisibleCount();
                    currentIndex = 0;

                    reviewTrack.querySelectorAll('[data-review-clone="true"]')
                        .forEach(function(clone) {
                            clone.remove();
                        });

                    for (let i = 0; i < Math.min(visibleCount, originalCount); i++) {
                        let clone = originalCards[i].cloneNode(true);

                        clone.setAttribute('data-review-clone', 'true');
                        clone.setAttribute('aria-hidden', 'true');

                        reviewTrack.appendChild(clone);
                    }

                    setPosition(false);

                    reviewTrack.offsetHeight;
                    reviewTrack.style.transition = '';

                    startReviewAutoPlay();
                }

                // 마지막 리뷰 다음에는 처음으로 연결
                reviewTrack.addEventListener('transitionend', function(event) {
                    if (event.target !== reviewTrack) return;

                    if (currentIndex >= originalCount) {
                        currentIndex = 0;
                        setPosition(false);

                        reviewTrack.offsetHeight;
                        reviewTrack.style.transition = '';
                    }
                });

                reviewViewport.addEventListener('mouseenter', function() {
                    isPaused = true;
                });

                reviewViewport.addEventListener('mouseleave', function() {
                    isPaused = false;
                });

                reviewCarousel.addEventListener('focusin', function() {
                    isPaused = true;
                });

                reviewCarousel.addEventListener('focusout', function() {
                    setTimeout(function() {
                        isPaused = reviewCarousel.contains(document.activeElement);
                    }, 0);
                });

                window.addEventListener('resize', function() {
                    clearTimeout(resizeTimer);

                    resizeTimer = setTimeout(function() {
                        if (visibleCount !== getVisibleCount()) {
                            rebuildReviewCarousel();
                        } else {
                            setPosition(false);
                        }
                    }, 150);
                });

                rebuildReviewCarousel();
            }
        }
    }


    // =====================================================
    // LOOKBOOK
    // =====================================================
    let lookbookTrack = document.querySelector('.lookbook-track');

    if (lookbookTrack) {
        let lookbookTabs = Array.from(document.querySelectorAll('[data-lookbook-tab]'));
        let lookbookPageLabel = document.querySelector('.lookbook-page');
        let lookbookPrevious = document.querySelector('.lookbook-prev');
        let lookbookNext = document.querySelector('.lookbook-next');
        let lookbookNote = document.querySelector('.lookbook-note');

        let currentLookbookPage = 0;

        let lookbookSets = [
            {
                note: '일상을 물들이는 무드, 가볍게 걸치는 오늘의 일상',
                image: './img/lookbook_md.jpg'
            },
            {
                note: '이번 주의 새로운 조합으로 완성하는 편안한 스타일',
                image: './img/lookbook_weekly.jpg'
            },
            {
                note: '느린 계절의 색과 질감을 담은 데일리 룩',
                image: './img/lookbook_vibe.jpg'
            }
        ];

        const firstPicks = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8]
        ];

        let lookbookProducts = [];

        function createLookbookImage(item, altText) {
            let image = document.createElement('img');
            image.src = item.image;
            image.alt = altText;
            image.loading = 'lazy';
            return image;
        }

        function updateLookbookPage() {
            let pageCount = lookbookTrack.children.length;

            if (pageCount === 0) return;

            lookbookTrack.style.transform =
                'translateX(-' + currentLookbookPage * 100 + '%)';

            if (lookbookPageLabel) {
                lookbookPageLabel.textContent =
                    (currentLookbookPage + 1) + ' / ' + pageCount;
            }

            if (lookbookPrevious) lookbookPrevious.disabled = false;
            if (lookbookNext) lookbookNext.disabled = false;
        }

        function renderLookbookSet(setIndex) {
            if (lookbookProducts.length < 9) return;

            let lookbookSet = lookbookSets[setIndex];

            if (!lookbookSet) return;

            currentLookbookPage = 0;
            lookbookTrack.innerHTML = '';

            lookbookTabs.forEach(function(tab, tabIndex) {
                let isActive = tabIndex === setIndex;

                tab.classList.toggle('active', isActive);
                tab.setAttribute('aria-pressed', String(isActive));
            });

            if (lookbookNote) {
                lookbookNote.textContent = lookbookSet.note;
            }
            let featureImage = document.querySelector('.lookbook-feature img');

            if (featureImage) {
                featureImage.src = lookbookSet.image;
            }

            let firstThree = firstPicks[setIndex].map(function(index) {
                return lookbookProducts[index];
            });

            let feature = document.querySelector('.lookbook-feature');

            if (feature && firstThree[0]) {
                feature.href = firstThree[0].link;
            }

            let excludedIndexes = firstPicks[setIndex];

            let remaining = lookbookProducts.filter(function(item, index) {
                return !excludedIndexes.includes(index);
            });

            remaining.sort(() => Math.random() - 0.5);

            let selectedProducts = firstThree.concat(remaining.slice(0, 6));

            for (let pageIndex = 0; pageIndex < 3; pageIndex++) {
                let slide = document.createElement('div');
                slide.className = 'lookbook-slide';

                let picks = document.createElement('div');
                picks.className = 'lookbook-picks';

                for (let pickIndex = 0; pickIndex < 3; pickIndex++) {
                    let item = selectedProducts[pageIndex * 3 + pickIndex];

                    if (!item) continue;

                    let pick = document.createElement('div');
                    pick.className = 'lookbook-pick';

                    pick.dataset.id = item.id;
                    pick.dataset.brand = item.brand;
                    pick.dataset.name = item.name;
                    pick.dataset.old = item.oldPrice;
                    pick.dataset.price = item.price;
                    pick.dataset.img = item.image;
                    pick.dataset.link = item.link || '#';
                    pick.dataset.colors = (item.colors || []).join(',');

                    let photo = document.createElement('div');
                    photo.className = 'lookbook-pick-photo';

                    let productLink = document.createElement('a');
                    productLink.href = item.link;
                    productLink.className = 'lookbook-product-link';
                    productLink.appendChild(createLookbookImage(item, item.name));

                    photo.appendChild(productLink);

                    let favorite = document.createElement('button');
                    favorite.type = 'button';
                    favorite.className = 'lookbook-pick-favorite like-btn';
                    favorite.setAttribute('aria-label', '찜하기');
                    favorite.dataset.likeKey = 'main:lookbook:' + setIndex + ':' + pageIndex + ':' + pickIndex + ':' + item.id;

                    photo.appendChild(favorite);
                    pick.appendChild(photo);

                    let brand = document.createElement('span');
                    brand.className = 'lookbook-brand';
                    brand.textContent = item.brand;

                    let colors = document.createElement('div');
                    colors.className = 'lookbook-colors';

                    item.colors.forEach(function(color) {
                        let swatch = document.createElement('span');
                        swatch.style.backgroundColor = color;
                        colors.appendChild(swatch);
                    });

                    let name = document.createElement('span');
                    name.className = 'lookbook-product-name';
                    name.textContent = item.name;

                    let price = document.createElement('span');
                    price.className = 'lookbook-product-price';
                    price.innerHTML = '<s>' + item.oldPrice + '</s> ' + item.price;

                    pick.append(brand, colors, name, price);
                    picks.appendChild(pick);
                }

                slide.appendChild(picks);
                lookbookTrack.appendChild(slide);
            }

            if (window.NuruLike) {
                window.NuruLike.refresh();
            }

            updateLookbookPage();
        }

        window.renderLookbook = function() {
            lookbookProducts = catalogProducts.filter(Boolean);

            if (lookbookProducts.length < 9) return;

            renderLookbookSet(0);
        };

        lookbookTabs.forEach(function(tab, index) {
            tab.addEventListener('click', function() {
                renderLookbookSet(index);
            });
        });

        if (lookbookPrevious) {
            lookbookPrevious.addEventListener('click', function() {
                let pageCount = lookbookTrack.children.length;

                if (pageCount === 0) return;

                currentLookbookPage =
                    (currentLookbookPage - 1 + pageCount) % pageCount;

                updateLookbookPage();
            });
        }

        if (lookbookNext) {
            lookbookNext.addEventListener('click', function() {
                let pageCount = lookbookTrack.children.length;

                if (pageCount === 0) return;

                currentLookbookPage =
                    (currentLookbookPage + 1) % pageCount;

                updateLookbookPage();
            });
        }
    }


    // =====================================================
    // CURATED TAB MENU
    // =====================================================
    tabbtn.on('click', function(){
        const index = $(this).index();

        $(this).addClass('active').siblings().removeClass('active');
        tabcon.eq(index).show().siblings().hide();

        tabcon.eq(index).find('.carousel-viewport').trigger('carousel:refresh');
    });

    $(window).on('resize', function(){
        $('.carousel-viewport').trigger('carousel:refresh');
    });


    // =====================================================
    // WISHLIST REFRESH
    // =====================================================
    if (window.NuruLike) {
        window.NuruLike.refresh();
    }
    

});
