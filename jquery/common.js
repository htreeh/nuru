// 공통 헤더와 네비게이션 로드
document.addEventListener('DOMContentLoaded', function() {
    function setMobileMenuOpen(isOpen) {
        document.body.classList.toggle('mobile-nav-open', isOpen);
        document.querySelectorAll('.mobile-menu-toggle').forEach(function(toggle) {
            toggle.setAttribute('aria-expanded', String(isOpen));
            toggle.setAttribute('aria-label', isOpen ? '카테고리 메뉴 닫기' : '카테고리 메뉴 열기');
        });
    }

    document.addEventListener('click', function(event) {
        const target = event.target;
        if (!(target instanceof Element)) {
            return;
        }

        const toggle = target.closest('.mobile-menu-toggle');

        if (toggle) {
            setMobileMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
            return;
        }

        if (target.closest('.nav a')) {
            setMobileMenuOpen(false);
            return;
        }

        if (
            document.body.classList.contains('mobile-nav-open') &&
            !target.closest('.nav') &&
            !target.closest('.mobile-menu-toggle')
        ) {
            setMobileMenuOpen(false);
        }
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && document.body.classList.contains('mobile-nav-open')) {
            setMobileMenuOpen(false);
            const toggle = document.querySelector('.mobile-menu-toggle');
            if (toggle) {
                toggle.focus();
            }
        }
    });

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
