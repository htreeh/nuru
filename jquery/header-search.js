
document.addEventListener('DOMContentLoaded', function () {
    // 동적으로 불러온 헤더에서도 검색 기능 작동
    document.addEventListener('click', function (e) {
        var toggle = e.target.closest('.search-toggle');

        if (toggle) {
            var search = toggle.closest('.header-search');
            var input = search.querySelector('.header-search-input');

            input.focus();
        }
    });

    // 검색 엔터키 이벤트
    document.addEventListener('keydown', function (e) {
        if (!e.target.matches('.header-search-input')) return;
        if (e.key !== 'Enter') return;

        // Product Search 모달이 열려 있으면 기존 페이지 이동 방지
        if (document.querySelector('.search-modal, #search-modal')) {
            e.preventDefault();
            return;
        }

        var query = e.target.value.trim();

        if (query) {
            window.location.href = 'category.html?search=' + encodeURIComponent(query);
        }
    });

    // 헤더 검색창 placeholder
    document.querySelectorAll('.header-search-input').forEach(function (input) {
        input.placeholder = '검색어를 입력해주세요.';
    });

    // 나중에 삽입되는 헤더에도 placeholder 적용
    var observer = new MutationObserver(function () {
        document.querySelectorAll('.header-search-input').forEach(function (input) {
            input.placeholder = '검색어를 입력해주세요.';
        });
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
});
