
document.addEventListener('DOMContentLoaded', function () {

    const modal = document.getElementById('insta-modal');
    const modalImage = document.getElementById('modal-image');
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
            caption: '이번 여름엔 뭐 입지?\n\n취향에 따라 골라 입는 6가지 파스텔 컬러! 부드러운 색감과 산뜻한 분위기로 나만의 여름 스타일을 완성해 보세요.\n\n단독으로 입어도, 다양한 아우터와 함께 레이어드해도 좋은 꾸준히 사랑받는 베이직 슬리브리스.\n\n오늘의 기분에 어울리는 컬러는 무엇인가요? 💛\n마음에 드는 컬러를 지금 바로 만나보세요↓\n\n#NURU #느루 #DailyWear',
            link: '../pdp09.html',
            comments: ['민소매 매치하기 딱인데요?', '하나만 걸쳐도 괜찮네요 가디건 걸치고 다녀도 좋겠어요'],
            likes: 128,
            date: '2026년 11월 20일'
        },
        2: {
            images: ['./img/instagram/detail/detail02.jpg'],
            caption: '편안함에 집중한 데일리 스타일.\n어떤 하루에도 부담 없이 함께하기 좋은 옷을 소개합니다.\n\n#NURU #DailyLook',
            comments: ['핏이 정말 예쁘네요!', '이런 스타일 좋아요 :)'],
            likes: 96,
            date: '2026년 11월 18일'
        },

        3: {
            images: ['./img/instagram/detail/detail03.jpg'],
            caption: '작은 디테일이 만드는 차이.\n오래도록 손이 가는 편안한 실루엣을 만나보세요.\n\n#NURU #Detail',
            comments: ['디테일이 예뻐요!', '분위기가 너무 좋아요.'],
            likes: 154,
            date: '2026년 11월 16일'
        },

        4: {
            images: ['./img/instagram/detail/detail04.jpg'],
            caption: '차분한 컬러와 자연스러운 조화.\n느루가 제안하는 이번 시즌의 무드입니다.\n\n#NURU #SeasonMood',
            comments: ['컬러 조합 최고예요 🤎', '분위기 있는 사진이네요.'],
            likes: 87,
            date: '2026년 11월 14일'
        },

        5: {
            images: ['./img/instagram/detail/detail05.jpg'],
            caption: '매일 입고 싶은 옷, 매일 함께하고 싶은 순간.\n느루의 새로운 시즌을 만나보세요.\n\n#NURU #NewSeason',
            comments: ['신상품 기대할게요!', '배너 분위기 너무 예뻐요.'],
            likes: 203,
            date: '2026년 11월 12일'
        },

        6: {
            images: ['./img/instagram/detail/detail06.jpg'],
            caption: '일상에 자연스럽게 스며드는 옷.\n과하지 않은 멋을 느루에서 만나보세요.\n\n#NURU #QuietEssentials',
            comments: ['느루만의 감성이 좋아요.', '구경하러 왔어요 :)'],
            likes: 176,
            date: '2026년 11월 10일'
        },

        7: {
            images: ['./img/instagram/detail/detail07.jpg'],
            caption: '오늘의 작은 기록.\n편안한 옷과 함께하는 평범하고 좋은 하루.\n\n#NURU #DailyRitual',
            comments: ['사진 분위기 좋네요!', '저도 이런 옷 찾고 있었어요.'],
            likes: 112,
            date: '2026년 11월 8일'
        },

        8: {
            images: ['./img/instagram/detail/detail08.jpg'],
            caption: '자연스러운 실루엣, 편안한 착용감.\n매일의 옷장에서 오래 함께할 아이템입니다.\n\n#NURU #Comfort',
            comments: ['착용감이 궁금해요!', '예쁜 옷 소개 감사합니다.'],
            likes: 145,
            date: '2026년 11월 5일'
        },

        9: {
            images: ['./img/instagram/detail/detail09.jpg'],
            caption: '느루와 함께하는 일상의 순간들.\n오늘도 나다운 편안함을 선택하세요.\n\n#NURU #Everyday',
            comments: ['마지막 사진도 예뻐요 🤍', '앞으로도 기대할게요!'],
            likes: 189,
            date: '2026년 11월 2일'
        },

        10: {
            images: ['./img/instagram/detail/detail10.jpg'],
            caption: '나만의 속도로 채워가는 하루.\n편안한 순간을 위한 작은 선택.\n\n#NURU #DailyStyle',
            comments: ['이런 분위기 너무 좋아요!', '아이템 정보 궁금해요.'],
            likes: 134,
            date: '2026년 10월 30일'
        },

        11: {
            images: [
                './img/instagram/detail/detail11.jpg',
                './img/instagram/detail/detail11-2.jpg',
                './img/instagram/detail/detail11-3.jpg',
                './img/instagram/detail/detail11-4.jpg'
            ],
            caption: '계절이 바뀌어도 변하지 않는 취향.\n오래 입고 싶은 옷을 소개합니다.\n\n#NURU #Timeless',
            comments: ['정말 예쁜 스타일이에요.', '코디 참고할게요!'],
            likes: 167,
            date: '2026년 10월 27일'
        },

        12: {
            images: ['./img/instagram/detail/detail12.jpg'],
            caption: '오늘의 취향은 무엇인가요?\n느루에게 궁금한 점을 남겨주세요.\n\n#NURU #AskNuru',
            comments: ['다음 신상품도 기대할게요!', '가을 코디 추천해주세요 🤍'],
            likes: 218,
            date: '2026년 10월 24일'
        }

    };


    // 현재 사진 표시
    function showImage(index) {

        currentIndex = index;
        modalImage.src = currentImages[currentIndex];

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


    // 캐러셀 아이콘 자동 표시
    document.querySelectorAll('.insta-post').forEach(function (post) {

        const postData = posts[post.dataset.post];

        const images = postData && postData.images
            ? postData.images.slice(0, 4)
            : [];

        const existingIndicator =
            post.querySelector('.post-indicator');

        if (images.length > 1) {

            if (!existingIndicator) {

                const indicator = document.createElement('span');

                indicator.className =
                    'post-indicator carousel-indicator';

                indicator.textContent = '▢';

                post.appendChild(indicator);

            }

        } else if (existingIndicator) {

            existingIndicator.remove();

        }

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
            const linkText = '마음에 드는 컬러를 지금 바로 만나보세요↓';

            if (postData.link) {

                const captionWithLink = captionText.replace(
                    linkText,
                    '<a href="' + postData.link + '" class="insta-link">' +
                    linkText + '</a>'
                );

                modalCaption.innerHTML =
                    captionWithLink.replace(/\n/g, '<br>');

            } else {

                modalCaption.innerHTML =
                    captionText.replace(/\n/g, '<br>');

            }   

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

        modal.style.display = 'none';

    });


    // 모달 바깥 클릭
    modal.addEventListener('click', function (e) {

        if (e.target === modal) {
            modal.style.display = 'none';
        }

    });


    // ESC 키로 닫기
    document.addEventListener('keydown', function (e) {

        if (e.key === 'Escape') {
            modal.style.display = 'none';
        }

    });

});
