// 공통 헤더와 네비게이션 로드
document.addEventListener('DOMContentLoaded', function() {
    // 헤더 로드
    const headerContainer = document.getElementById('header-container');
    if (headerContainer) {
        fetch('header.html')
            .then(response => response.text())
            .then(data => {
            headerContainer.innerHTML = data;

            // 헤더 검색 버튼 초기화
            const searchToggle = headerContainer.querySelector('.search-toggle');
            const searchInput = headerContainer.querySelector('.header-search-input');

            if (searchToggle && searchInput) {
                searchToggle.addEventListener('click', function () {
                    searchInput.focus();
                });
            }

            // 기존 검색 초기화 유지
            if (typeof initHeaderSearch === 'function') {
                initHeaderSearch();
            }

            // Product Search 모달 불러오기
            if (!document.querySelector('script[src="jquery/search-modal.js"]')) {
                const searchModalScript = document.createElement('script');
                searchModalScript.src = 'jquery/search-modal.js';
                document.body.appendChild(searchModalScript);
            }
            })
            .catch(error => console.error('헤더 로드 실패:', error));
    }

    // 네비게이션 로드
    const navContainer = document.getElementById('nav-container');
    if (navContainer) {
        fetch('nav.html')
            .then(response => response.text())
            .then(data => {
                navContainer.innerHTML = data;
            })
            .catch(error => console.error('네비게이션 로드 실패:', error));
    }
});
