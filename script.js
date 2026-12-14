// Простое мобильное меню
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.navigation');

menuButton.addEventListener('click', function () {
    navigation.classList.toggle('open');
    menuButton.classList.toggle('open');
});

document.querySelectorAll('.navigation a').forEach(function (link) {
    link.addEventListener('click', function () {
        navigation.classList.remove('open');
        menuButton.classList.remove('open');
    });
});

// Появление блоков и отдельных элементов при прокрутке
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach(function (item) {
        revealObserver.observe(item);
    });

    // Небольшая последовательная задержка для элементов внутри секций
    const animatedElements = document.querySelectorAll(
        '.hero-content > *, .about > *, .features h2, .feature-card, ' +
        '.contact-card, .reviews h2, .review-card, .final-cta > *, .footer > *'
    );

    animatedElements.forEach(function (item) {
        item.classList.add('reveal-item');
        const siblings = Array.from(item.parentElement.children).filter(function (child) {
            return child.classList.contains('reveal-item');
        });
        const delay = Math.min(siblings.indexOf(item) * 100, 400);
        item.style.setProperty('--reveal-delay', delay + 'ms');
        revealObserver.observe(item);
    });
} else {
    revealItems.forEach(function (item) {
        item.classList.add('visible');
    });
}

// Слайдер отзывов
const track = document.querySelector('.reviews-track');
const reviewCards = document.querySelectorAll('.review-card');
const dotsBox = document.querySelector('.slider-dots');
const prevButton = document.querySelector('.slider-arrow.prev');
const nextButton = document.querySelector('.slider-arrow.next');
let currentSlide = 0;

function getVisibleCards() {
    return window.innerWidth <= 700 ? 1 : 2;
}

function getMaxSlide() {
    return Math.max(0, reviewCards.length - getVisibleCards());
}

function createDots() {
    dotsBox.innerHTML = '';
    for (let i = 0; i <= getMaxSlide(); i++) {
        const dot = document.createElement('button');
        dot.className = 'slider-dot';
        dot.setAttribute('aria-label', 'Показать отзывы ' + (i + 1));
        dot.addEventListener('click', function () {
            currentSlide = i;
            updateSlider();
        });
        dotsBox.appendChild(dot);
    }
}

function updateSlider() {
    if (currentSlide > getMaxSlide()) currentSlide = getMaxSlide();
    const cardWidth = reviewCards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    track.style.transform = 'translateX(-' + (currentSlide * (cardWidth + gap)) + 'px)';

    document.querySelectorAll('.slider-dot').forEach(function (dot, index) {
        dot.classList.toggle('active', index === currentSlide);
    });
}

prevButton.addEventListener('click', function () {
    currentSlide = currentSlide <= 0 ? getMaxSlide() : currentSlide - 1;
    updateSlider();
});

nextButton.addEventListener('click', function () {
    currentSlide = currentSlide >= getMaxSlide() ? 0 : currentSlide + 1;
    updateSlider();
});

window.addEventListener('resize', function () {
    createDots();
    updateSlider();
});

createDots();
updateSlider();

// Отправка демо-формы: данные пока никуда не отправляются
const contactForm = document.querySelector('#contact-form');
contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const status = document.querySelector('.form-status');
    status.textContent = 'Спасибо! Сообщение подготовлено.';
    contactForm.reset();
});

// Кастомный курсор только на компьютере
if (window.matchMedia('(pointer: fine)').matches) {
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');

    document.addEventListener('mousemove', function (event) {
        dot.style.opacity = '1';
        ring.style.opacity = '1';
        dot.style.left = event.clientX + 'px';
        dot.style.top = event.clientY + 'px';
        ring.style.left = event.clientX + 'px';
        ring.style.top = event.clientY + 'px';
    });

    document.querySelectorAll('a, button, input, textarea').forEach(function (item) {
        item.addEventListener('mouseenter', function () {
            ring.classList.add('hover');
        });
        item.addEventListener('mouseleave', function () {
            ring.classList.remove('hover');
        });
    });
}
