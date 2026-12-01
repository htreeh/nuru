document.addEventListener('DOMContentLoaded', function () {

    const banner = document.getElementById('promo-banner');

    if (!banner) return;

    const track = banner.querySelector('.promo-track');
    const slides = banner.querySelectorAll('.promo-slide');
    const count = banner.querySelector('.promo-count');
    const prev = banner.querySelector('.promo-prev');
    const next = banner.querySelector('.promo-next');
    const close = banner.querySelector('.promo-close');

    let currentIndex = 0;
    let autoSlide;

    function showSlide(index) {
        currentIndex = (index + slides.length) % slides.length;

        track.style.transform =
            'translateX(-' + (currentIndex * 100) + '%)';

        count.textContent =
            String(currentIndex + 1).padStart(2, '0') + ' / 04';
    }

    function startAutoSlide() {
        clearInterval(autoSlide);

        if (banner.matches(':hover')) return;

        autoSlide = setInterval(function () {
            showSlide(currentIndex + 1);
        }, 4000);
    }

    prev.addEventListener('click', function () {
        showSlide(currentIndex - 1);
        startAutoSlide();
    });

    next.addEventListener('click', function () {
        showSlide(currentIndex + 1);
        startAutoSlide();
    });

    close.addEventListener('click', function () {
        banner.style.display = 'none';
        clearInterval(autoSlide);
    });

    showSlide(0);
    startAutoSlide();
    // 배너에 마우스를 올리면 자동 전환 정지
    banner.addEventListener('mouseenter', function () {
        clearInterval(autoSlide);
    });

    // 마우스를 빼면 자동 전환 재개
    banner.addEventListener('mouseleave', function () {
        startAutoSlide();
    });
    // 메인 배너를 지나 스크롤하면 프로모션 표시
    const mainSlider = document.getElementById('slider');

    if (mainSlider) {
        function updatePromoVisibility() {
            const sliderBottom = mainSlider.getBoundingClientRect().bottom;
            banner.classList.toggle('is-visible', sliderBottom <= 10);
        }

        window.addEventListener('scroll', updatePromoVisibility);
        window.addEventListener('resize', updatePromoVisibility);

        updatePromoVisibility();
    }

    });