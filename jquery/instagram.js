
document.addEventListener('DOMContentLoaded', function () {

    const modal = document.getElementById('insta-modal');
    const modalImage = document.getElementById('modal-image');
    const modalVideo = document.getElementById('modal-video');
    const modalCaption = document.getElementById('modal-caption');
    const modalComments = document.getElementById('modal-comments');
    const modalLikes = document.getElementById('modal-likes');
    const modalDate = document.getElementById('modal-date');
    const modalTags = document.getElementById('modal-tags');

    const closeBtn = document.querySelector('.insta-modal-close');
    const prevBtn = document.querySelector('.modal-prev');
    const nextBtn = document.querySelector('.modal-next');
    const modalCounter = document.querySelector('.modal-counter');

    let currentImages = [];
    let currentIndex = 0;

    // 게시물별 콘텐츠
    const posts = {

        1: {
            images: [
                './img/instagram/detail/detail01.jpg',
                './img/instagram/detail/detail01-2.jpg',
                './img/instagram/detail/detail01-3.jpg'
            ],
            caption: '이번 여름엔 뭐 입지?🩵\n\n취향에 따라 골라 입는 6가지 파스텔 컬러! 부드러운 색감과 산뜻한 분위기로 나만의 여름 스타일을 완성해 보세요.\n\n단독으로 입어도, 다양한 아우터와 함께 레이어드해도 좋은 꾸준히 사랑받는 베이직 슬리브리스.\n\n오늘의 기분에 어울리는 컬러는 무엇인가요? 💛\n마음에 드는 컬러를 지금 바로 만나보세요↓\n\n#NURU #민소매탑 #나시코디',
            link: '../pdp09.html',
            comments: ['민소매 매치하기 딱인데요?', '하나만 걸쳐도 괜찮네요 가디건 걸치고 다녀도 좋겠어요'],
            likes: 128,
            date: '2026년 11월 20일',
            type: 'carousel',
        },

        2: {
            images: ['./img/instagram/detail/detail02.jpg',
                     './img/instagram/detail/detail02-1.gif'
            ],
            caption: '올 가을 느루의 가을 옷장이 궁금해요?˚₊‧\n\n차분한 체크 패턴에 깔끔한 화이트 이너, 그리고 블랙 스커트까지 과하지 않지만 단정한 실루엣 덕분에 매일 손이 가는 조합이에요 주머니에 손 툭 넣고 걷는 순간까지 자연스러운 핏.\n\n타탄 자켓으로 올 가을 스타일과 따뜻함 둘 다 챙기면 어때요?\n\n#NURU #체크자켓 #가을코디 #아웃핏',
            link: '../pdp07.html',
            comments: ['핏이 정말 예쁘네요!', '이런 스타일 좋아요 :)'],
            likes: 96,
            date: '2026년 11월 18일',
            type: 'reel',
        },

        3: {
            images: ['./img/instagram/detail/detail03.jpg',
                     './img/instagram/detail/detail03-1.mp4',
                     './img/instagram/detail/detail03-2.gif'
            ],
            caption: '작은 디테일이 만드는 차이.\n오래도록 손이 가는 편안한 실루엣을 만나보세요.\n\n과하지 않은 실루엣, 은은하게 잡히는 가죽 결\n깔끔한 그레이 톤 위에서 더 선명해지는 블랙 레더 재킷\n핏과 디테일만으로도 충분할 때, 오늘의 아우터✧\n\n올 가을에 스타일리시하게 매치할까요?\n\n#레더재킷 #가죽자켓 #겨울아우터 #룩북',
            link: '../pdp04.html',
            comments: ['디테일 너무 예쁜데요?', '꾸안꾸 스타일로 걸치기 좋아보여요'],
            likes: 154,
            date: '2026년 11월 16일',
            type: 'reel',
        },

        4: {
            images: ['./img/instagram/detail/detail04.jpg',
                     './img/instagram/detail/detail04-1.jpg'
            ],
            caption: '계절이 바뀌어도 변하지 않는 취향, 느루와 함께 시작해 보세요 ⋆⁺₊⋆\n\n옷장 속에서 가장 손이 자주 가는 데일리 아이템부터 특별한 날을 위한 코트와 자켓까지,지금 느루에 처음 오신 분들께는 첫 만남의 설렘을 담아 전 상품 10% 할인 쿠폰을 드리고 있어요💛\n\n오늘의 작은 일상 속, 오래도록 함께할 옷을 지금 바로 만나보세요↓\n\n#NURU #신규회원할인 #신규가입쿠폰 #style',
            link: '../index.html',
            comments: ['코트 너무 예쁜데요? 하나 장만해야겠어요', '느루라니 느낌이 좋네요'],
            likes: 87,
            date: '2026년 11월 14일',
            type: 'carousel'
        },

        5: {
            images: ['./img/instagram/detail/detail05.jpg',
                     './img/instagram/detail/detail05-1.jpg'
            ],
            caption: '계절이 바뀌어도 변하지 않는 취향, 옷장 속에서 가장 손이 자주 가는 데일리 아이템부터 특별한 날을 위한 코트와 자켓까지ღ\n\n지금 느루에 처음 오신 분들께는첫 만남의 설렘을 담아 두 가지 혜택을 준비했어요🖤\n▫️ 첫 구매 5% 추가 포인트 적립\n▫️ 3만 원 이상 구매 시 무료배송\n\n오늘의 작은 일상 속, 오래도록 함께할 옷을 지금 바로 만나보세요↓\n\n#NURU #첫구매적립 #무료배송 #OOTD',
            link: '../index.html',
            comments: ['코트 너무 예쁜데요? 하나 장만해야겠어요', '느루라니 느낌이 좋네요'],
            likes: 87,
            date: '2026년 11월 14일',
            type: 'carousel'
        },

        6: {
            images: ['./img/instagram/detail/detail06.jpg',
                     './img/instagram/detail/detail06-1.jpg'
            ],
            caption: '계절이 바뀌어도 변하지 않는 취향, 옷장 속에서 가장 손이 자주 가는 데일리 아이템부터 특별한 날을 위한 코트와 자켓까지ღ\n\n지금 느루에 처음 오신 분들께는첫 만남의 설렘을 담아 두 가지 혜택을 준비했어요💚\n▫️ 첫 구매 5% 추가 포인트 적립\n▫️ 3만 원 이상 구매 시 무료배송\n\n오늘의 작은 일상 속, 오래도록 함께할 옷을 지금 바로 만나보세요↓\n\n#NURU #첫구매적립 #무료배송 #OOTD',
            link: '../index.html',
            comments: ['코트 너무 예쁜데요? 하나 장만해야겠어요', '느루라니 느낌이 좋네요'],
            likes: 87,
            date: '2026년 11월 14일',
            type: 'carousel'
        },

        7: {
            images: ['./img/instagram/detail/detail07.jpg'],
            caption: '오늘의 작은 일상 기록⋆⁺₊⋆\n\n허리선에서 딱 떨어지는 크롭 기장이 룩의 비율을 단정하게 잡아주고, 블랙 비니와 숄더백으로 시크한 무드를 더했습니다.\n\n실제로 모델분이 자주 입고 오세요 청바지와 매치해도 너무 예쁘지 않나요?💙🖤\n\n모델도 자주 찾는 이옷이 궁금하다면?↓\n\n#NURU #DailyRecord #MiXmatch',
            comments: ['비니와 입으니 더 언발라스하고 예뻐요', '저도 이런 옷 찾고 있었어요 청바지랑 잘 어울려요'],
            link: '../pdp07.html',
            likes: 112,
            date: '2026년 11월 8일',
            type: 'single'
        },

        8: {
            images: ['./img/instagram/detail/detail08.jpg'],
            caption: '오늘의 작은 일상 기록⋆⁺₊⋆\n\n허리선에서 딱 떨어지는 크롭 기장이 룩의 비율을 단정하게 잡아주고, 블랙 비니와 숄더백으로 시크한 무드를 더했습니다.\n\n실제로 모델분이 자주 입고 오세요 청바지와 매치해도 너무 예쁘지 않나요?💙🖤\n\n모델도 자주 찾는 이옷이 궁금하다면?↓\n\n#NURU #DailyRecord #MiXmatch',
            comments: ['우아한 고양이가 입을법하네요', '예쁜 옷 소개 감사합니다ㅎ'],
            link: '../pdp07.html',
            likes: 145,
            date: '2026년 11월 5일',
            type: 'single'
        },

        9: {
            images: ['./img/instagram/detail/detail09.jpg'],
            caption: '오늘의 작은 일상 기록⋆⁺₊⋆\n\n허리선에서 딱 떨어지는 크롭 기장이 룩의 비율을 단정하게 잡아주고, 블랙 비니와 숄더백으로 시크한 무드를 더했습니다.\n\n실제로 모델분이 자주 입고 오세요 청바지와 매치해도 너무 예쁘지 않나요?💙🖤\n\n모델도 자주 찾는 이옷이 궁금하다면?↓\n\n#NURU #DailyRecord #MiXmatch',
            comments: ['예뻐요 🤍', '뒤에서 봐도 예쁘네요 구입할래요 ㅎ'],
            link: '../pdp07.html',
            likes: 189,
            date: '2026년 11월 2일',
            type: 'single'
        },

        10: {
            images: ['./img/instagram/detail/detail10.jpg',
                     './img/instagram/detail/detail10-1.jpg'
            ],
            caption: '오늘은 한껏 멋을 내고싶다면?\n\n무광의 블랙이 예뻐요 시크하게 원하는 아이템과 매치하면 오늘의 룩 완성 깔끔하고 너무 핏하지 않은 조임이 옷장에서 가장 먼저 고르게 되는 비결 같아요୨୧\n예쁜 리뷰 후기도 있어요\n\n\n매치한 아이템들과 정보들이 궁금하다면?↓\n빈티지 레더 스트랩 자켓\n모던 레더 미디 스커트\n\n#NURU #DailyStyle',
            comments: ['이런 분위기 너무 좋아요!', '아이템 정보 궁금해요.'],
            links: [
                { text: '빈티지 레더 스트랩 자켓', url: '../pdp04.html' },
                { text: '모던 레더 미디 스커트', url: '../pdp15.html' }
            ],
            likes: 134,
            date: '2026년 10월 30일',
            type: 'carousel'
        },

        11: {
            images: [
                './img/instagram/detail/detail11.jpg',
                './img/instagram/detail/detail11-1.jpg'
            ],
            caption: '계절이 바뀌어도 변하지 않는 취향,\n오래 입고 싶은 옷을 소개해요\n\n저희 느루의 막내 MD가 가장 애용하는 자켓이래요\n\n여러분의 선택은요? 데님 VS 베이지\n 기대평과 함께 색상 적어주시면 추첨으로 한분께 따뜻한 가을자켓 보내드려요💙🤎\n\n다양한 색상과 함께 가을 자켓 구경가기↓\n\n#NURU #가을자켓 #댓글이벤트',
            comments: ['저는 베이지요 가을 베스트는 베이지죠~', '데님이요 청청으로 입고 실버 목걸이 포인트로 착용할래요'],
            link: '../pdp02.html',
            likes: 167,
            date: '2026년 10월 27일',
            type: 'carousel'
        },

        12: {
            images: ['./img/instagram/detail/detail12.jpg',
                     './img/instagram/detail/detail12-1.jpg'
            ],
            caption: '리본이 포인트인 탑은 어떠세요?⋆୨୧˚\n\n앞면이 오픈된 가디건 스타일로, 리본 스트랩으로 자연스럽게 묶어 연출할 수 있어 여성스러운 분위기를 더해줘요\n\n핏한 크롭 기장에 단독으로도 얇은 티셔츠와 함께 매치해도 예뻐요🖤\n\n예쁜 니트탑 정보 궁금하세요?\n#NURU #니트탑 #리본탑',
            comments: ['리본으로 묶는거 너무 예쁜데요? 완전 포인트', '옆라인도 예쁘네요 팔뚝살 가려주나요?'],
            link: '../pdp10.html',
            likes: 218,
            date: '2026년 10월 24일',
            type: 'carousel'
        }

    };


    // 현재 사진 및 영상 표시
    function showImage(index) {

        currentIndex = index;

        const currentFile = currentImages[currentIndex];
        const isVideo = /\.mp4(?:\?.*)?$/i.test(currentFile);

        if (isVideo) {

            modalImage.style.display = 'none';
            modalVideo.style.display = 'block';

            modalVideo.src = currentFile;
            modalVideo.load();

            const playPromise = modalVideo.play();

            if (playPromise !== undefined) {
                playPromise.catch(function () {});
            }

        } else {

            modalVideo.pause();
            modalVideo.removeAttribute('src');
            modalVideo.load();

            modalVideo.style.display = 'none';
            modalImage.style.display = 'block';

            modalImage.src = currentFile;

        }

        const multiple = currentImages.length > 1;

        prevBtn.style.display = multiple ? 'block' : 'none';
        nextBtn.style.display = multiple ? 'block' : 'none';
        modalCounter.style.display = multiple ? 'block' : 'none';

        modalCounter.textContent =
            (currentIndex + 1) + '/' + currentImages.length;

    }


    // 이전 사진
    prevBtn.addEventListener('click', function (e) {

        e.stopPropagation();

        const index =
            (currentIndex - 1 + currentImages.length) % currentImages.length;

        showImage(index);

    });


    // 다음 사진
    nextBtn.addEventListener('click', function (e) {

        e.stopPropagation();

        const index =
            (currentIndex + 1) % currentImages.length;

        showImage(index);

    });


    // 게시물 노출 순서
    const postOrder = [4, 5, 6, 1, 2, 3, 7, 8, 9, 10, 11, 12];

    const instaGrid = document.querySelector('.insta-grid');

    if (instaGrid) {
        postOrder.forEach(function (number) {
            const post = instaGrid.querySelector(
                '.insta-post[data-post="' + number + '"]'
            );

            if (post) {
                instaGrid.appendChild(post);
            }
        });
    }


    // 게시물별 아이콘 표시
    const postIcons = {
        1: 'photo',
        2: 'video',
        3: 'video',
        4: 'pin',
        5: 'pin',
        6: 'pin',
        10: 'photo',
        11: 'photo',
        12: 'photo'
    };

    document.querySelectorAll('.insta-post').forEach(function (post) {

        const postNumber = Number(post.dataset.post);
        const iconType = postIcons[postNumber];

        const existingIndicator =
            post.querySelector('.post-indicator');

        if (existingIndicator) {
            existingIndicator.remove();
        }

        if (!iconType) return;

        const indicator = document.createElement('span');
        indicator.className = 'post-indicator';

        if (iconType === 'pin') {
            indicator.innerHTML = `
                <svg viewBox="0 0 24 24" width="40" height="40"
                    fill="white">
                    <path d="M16.5 2.5
                        Q17 2.2 17.5 2.7
                        L21.3 6.5
                        Q22 7.2 21.2 7.7
                        L18.5 9
                        L15.5 12
                        L16.2 14.8
                        Q16.4 15.5 15.8 16
                        L14.8 16.8
                        Q14.3 17.2 13.8 16.7
                        L11.5 14.5
                        L7 18.8
                        Q6.2 19.5 5.5 18.8
                        Q4.8 18.1 5.5 17.4
                        L9.8 13
                        L7.5 10.7
                        Q7 10.2 7.5 9.7
                        L8.5 8.7
                        Q9 8.2 9.7 8.4
                        L12.5 9
                        L15.5 6
                        Z"/>
                </svg>`;
        }

        else if (iconType === 'photo') {
            indicator.innerHTML = `
                <svg viewBox="0 0 24 24" width="40" height="40"
                    fill="none" stroke="white" stroke-width="2"
                    stroke-linecap="round" stroke-linejoin="round">
                    <rect x="7" y="3" width="14" height="14" rx="2.5"/>
                    <path d="M5 7H4.5A2.5 2.5 0 0 0 2 9.5v10
                        A2.5 2.5 0 0 0 4.5 22h10
                        A2.5 2.5 0 0 0 17 19.5V19"/>
                </svg>`;
        }

        else if (iconType === 'video') {
            indicator.innerHTML = `
                <svg viewBox="0 0 24 24" width="40" height="40"
                    fill="none" stroke="white" stroke-width="2"
                    stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="3"/>
                    <path d="M10 9L15 12L10 15Z"
                        fill="white" stroke="none"/>
                </svg>`;
        }

        post.appendChild(indicator);

    });


    // 게시물 클릭
    document.querySelectorAll('.insta-post').forEach(function (post) {

        post.addEventListener('click', function () {

            const postNumber = this.dataset.post;
            const postData = posts[postNumber];
            const image = this.querySelector('img');

            if (!postData || !image) return;

            // 상세 이미지 불러오기
            currentImages = postData.images.slice(0, 4);

            showImage(0);
            modalImage.alt = image.alt;


            // 본문과 해시태그 분리
            const hashtags =
                postData.caption.match(/#[^\s#]+/g) || [];

            const captionText = postData.caption
                .replace(/#[^\s#]+/g, '')
                .trim();


            // 본문 링크 적용
            let captionWithLink = captionText;

            // 여러 개의 링크가 있는 경우
            if (postData.links) {
                postData.links.forEach(function (link) {
                    captionWithLink = captionWithLink.replace(
                        link.text,
                        '<a href="' + link.url + '" class="insta-link">' +
                        link.text + '</a>'
                    );
                });

            // 기존 단일 링크가 있는 경우
            } else if (postData.link) {
                const linkTexts = [
                    '마음에 드는 컬러를 지금 바로 만나보세요↓',
                    '올 가을에 스타일리시하게 매치할까요?',
                    '타탄 자켓으로 올 가을 스타일과 따뜻함 둘 다 챙기면 어때요?',
                    '모델도 자주 찾는 이옷이 궁금하다면?↓',
                    '다양한 색상과 함께 가을 자켓 구경가기↓',
                    '예쁜 니트탑 정보 궁금하세요?',
                    '오늘의 작은 일상 속, 오래도록 함께할 옷을 지금 바로 만나보세요↓'
                ];

                linkTexts.forEach(function (text) {
                    captionWithLink = captionWithLink.replace(
                        text,
                        '<a href="' + postData.link + '" class="insta-link">' +
                        text + '</a>'
                    );
                });
            }

            modalCaption.innerHTML = captionWithLink.replace(/\n/g, '<br>');


            // 파란색 해시태그
            modalTags.textContent = hashtags.join(' ');


            // 댓글 2개 표시
            modalComments.innerHTML = postData.comments
                .slice(0, 2)
                .map(function (comment) {

                    return '<p><strong>사용자</strong> ' +
                        comment + '</p>';

                })
                .join('');


            // 좋아요
            modalLikes.textContent =
                '좋아요 ' + postData.likes + '개';


            // 날짜
            modalDate.textContent = postData.date;


            // 모달 열기
            modal.style.display = 'flex';

        });

    });


    // 닫기 버튼
    closeBtn.addEventListener('click', function () {
        modalVideo.pause();
        modalVideo.removeAttribute('src');
        modalVideo.load();

        modal.style.display = 'none';
    });


    // 모달 바깥 클릭
    modal.addEventListener('click', function (e) {

        if (e.target === modal) {
            modalVideo.pause();
            modalVideo.removeAttribute('src');
            modalVideo.load();

            modal.style.display = 'none';
        }

    });


    // ESC 키로 닫기
    document.addEventListener('keydown', function (e) {

        if (e.key === 'Escape') {
            modalVideo.pause();
            modalVideo.removeAttribute('src');
            modalVideo.load();

            modal.style.display = 'none';
        }

    });

});
