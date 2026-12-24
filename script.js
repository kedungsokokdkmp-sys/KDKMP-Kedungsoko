
/* =================================
   MENU NAVIGASI
================================= */

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {

    menuToggle.addEventListener('click', () => {

        const isOpen = navMenu.classList.toggle('open');

        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.textContent = isOpen ? '✕' : '☰';

    });

    navMenu.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            navMenu.classList.remove('open');

            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.textContent = '☰';

        });

    });

}


/* =================================
   TAHUN OTOMATIS FOOTER
================================= */

const yearElement = document.getElementById('year');

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =================================
   FORMULIR PENDAFTARAN ANGGOTA
================================= */

const joinForm = document.getElementById('joinForm');

if (joinForm) {

    joinForm.addEventListener('submit', event => {

        event.preventDefault();

        const form = event.currentTarget;
        const data = new FormData(form);

        const nama = (data.get('nama') || '').trim();

        const formMessage = document.getElementById('formMessage');

        if (formMessage) {

            formMessage.textContent =
                `Terima kasih, ${nama}. Formulir demo berhasil diperiksa. Hubungkan formulir ke WhatsApp atau server untuk menerima pendaftaran.`;

        }

        form.reset();

    });

}



/* =================================
   AUTO SLIDER BERANDA
================================= */

const slides = document.querySelectorAll('.hero-slide');

let currentSlide = 0;
let sliderTimer = null;

function showSlide(index) {

    if (slides.length === 0) return;

    slides[currentSlide].classList.remove('active');

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add('active');

}

function nextSlide() {

    showSlide(currentSlide + 1);

}

function startSlider() {

    if (slides.length <= 1) return;

    clearInterval(sliderTimer);

    sliderTimer = setInterval(() => {
        nextSlide();
    }, 4000);

}

if (slides.length > 0) {

    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === 0);
    });

    startSlider();

}


/* =================================
   AUTO SLIDER PROMOSI
================================= */

const promoSlides = document.querySelectorAll('.promo-slide');
const promoDots = document.querySelectorAll('.promo-dot');

const promoNext = document.querySelector('.promo-next');
const promoPrev = document.querySelector('.promo-prev');

let promoIndex = 0;
let promoTimer = null;


function showPromo(index) {

    if (promoSlides.length === 0) return;

    promoSlides[promoIndex]?.classList.remove('active');
    promoDots[promoIndex]?.classList.remove('active');

    promoIndex = (index + promoSlides.length) % promoSlides.length;

    promoSlides[promoIndex].classList.add('active');
    promoDots[promoIndex]?.classList.add('active');

}


function nextPromo() {

    showPromo(promoIndex + 1);

}


function prevPromo() {

    showPromo(promoIndex - 1);

}


function startPromo() {

    if (promoSlides.length <= 1) return;

    clearInterval(promoTimer);

    promoTimer = setInterval(() => {

        nextPromo();

    }, 4000);

}


if (promoSlides.length > 0) {

    // Pastikan promosi pertama aktif
    promoSlides.forEach((slide, index) => {
        slide.classList.toggle('active', index === 0);
    });

    promoDots.forEach((dot, index) => {
        dot.classList.toggle('active', index === 0);
    });

    if (promoNext) {

        promoNext.addEventListener('click', () => {

            nextPromo();
            startPromo();

        });

    }

    if (promoPrev) {

        promoPrev.addEventListener('click', () => {

            prevPromo();
            startPromo();

        });

    }

    promoDots.forEach((dot, index) => {

        dot.addEventListener('click', () => {

            showPromo(index);
            startPromo();

        });

    });

    startPromo();

}


/* =================================
   SCROLL REVEAL ANIMATION
================================= */

document.addEventListener('DOMContentLoaded', function () {

    // Ambil elemen yang akan diberi animasi
    const revealElements = document.querySelectorAll(
        'section, .product-card, .news-card, .promo-card, ' +
        '.about-card, .service-card, .category-card'
    );


    // Tambahkan class animasi
    revealElements.forEach(element => {

        // Hindari animasi ganda
        if (
            element.classList.contains('no-reveal') ||
            element.classList.contains('reveal') ||
            element.classList.contains('reveal-card')
        ) {
            return;
        }

        if (
            element.matches(
                '.product-card, .news-card, .promo-card, .service-card, .category-card'
            )
        ) {

            element.classList.add('reveal-card');

        } else {

            element.classList.add('reveal');

        }

    });


    // Periksa dukungan IntersectionObserver
    if (!('IntersectionObserver' in window)) {

        document.querySelectorAll(
            '.reveal, .reveal-card, .reveal-image'
        ).forEach(element => {

            element.classList.add('show');

        });

        return;

    }


    // Amati elemen ketika masuk layar
    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('show');

                // Animasi hanya sekali
                observer.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px'

    });


    // Jalankan observer
    document.querySelectorAll(
        '.reveal, .reveal-card, .reveal-image'
    ).forEach(element => {

        observer.observe(element);

    });

});


/* =================================
   ANIMASI MENU MEDIA SOSIAL
================================= */

const socialFloating = document.getElementById('socialFloating');
const socialToggle = document.getElementById('socialToggle');

if (socialFloating && socialToggle) {

    socialToggle.addEventListener('click', function () {

        socialFloating.classList.toggle('active');

        const isOpen = socialFloating.classList.contains('active');

        socialToggle.setAttribute('aria-expanded', String(isOpen));

        socialToggle.setAttribute(
            'aria-label',
            isOpen ? 'Tutup media sosial' : 'Buka media sosial'
        );

    });

}


/* =====================================
   SKELETON LOADING KARTU WEBSITE
===================================== */

document.addEventListener('DOMContentLoaded', function () {

    // Elemen kartu yang menggunakan skeleton
    const skeletonTargets = document.querySelectorAll(
        '.product-card, .news-card, .promo-card, ' +
        '.service-card, .category-card'
    );

    // Membuat skeleton pada kartu
    skeletonTargets.forEach(card => {

        // Hindari skeleton ganda
        if (card.querySelector('.skeleton-card-overlay')) {
            return;
        }

        card.style.position = 'relative';
        card.style.overflow = 'hidden';

        const skeleton = document.createElement('div');

        skeleton.className = 'skeleton-card-overlay';

        skeleton.innerHTML = `
            <div class="skeleton-image-placeholder"></div>
            <div class="skeleton-line medium"></div>
            <div class="skeleton-line"></div>
            <div class="skeleton-line short"></div>
            <div class="skeleton-line medium"></div>
        `;

        card.appendChild(skeleton);

    });


    // SKELETON GAMBAR
    const images = document.querySelectorAll(
        'img:not([data-skeleton-ignore])'
    );

    images.forEach(img => {

        if (img.complete && img.naturalWidth > 0) {
            return;
        }

        const parent = img.parentElement;

        if (!parent) return;

        parent.classList.add('skeleton-image');

        const removeImageSkeleton = function () {
            parent.classList.add('image-loaded');
        };

        img.addEventListener(
            'load',
            removeImageSkeleton,
            { once: true }
        );

        img.addEventListener(
            'error',
            removeImageSkeleton,
            { once: true }
        );

    });

});


/* =====================================
   HILANGKAN SKELETON SETELAH LOAD
===================================== */

window.addEventListener('load', function () {

    // Beri waktu agar animasi terlihat
    setTimeout(function () {

        // Hilangkan skeleton kartu
        document.querySelectorAll(
            '.skeleton-card-overlay'
        ).forEach(skeleton => {

            skeleton.classList.add('skeleton-hide');

            setTimeout(() => {
                skeleton.remove();
            }, 450);

        });

        // Tampilkan gambar yang sudah selesai dimuat
        document.querySelectorAll(
            '.skeleton-image'
        ).forEach(parent => {

            const img = parent.querySelector('img');

            if (img && img.complete) {
                parent.classList.add('image-loaded');
            }

        });

    }, 500);

});


/* ==========================================
   GLOBAL SKELETON LOADING
   KDKMP KEDUNGSOKO
========================================== */

(function () {

    const skeleton = document.getElementById('globalSkeleton');

    if (!skeleton) return;

    // Tunggu seluruh halaman dan gambar selesai dimuat
    window.addEventListener('load', function () {

        // Pastikan skeleton sempat terlihat
        setTimeout(function () {

            skeleton.classList.add('hide');

            // Hapus dari halaman setelah animasi
            setTimeout(function () {

                skeleton.remove();

            }, 600);

        }, 400);

    });

})();


/* ==========================================
   FADE UP ANIMATION
   KDKMP KEDUNGSOKO
========================================== */

document.addEventListener('DOMContentLoaded', function () {

    // Elemen yang akan dianimasikan
    const fadeElements = document.querySelectorAll(
        'section h1, section h2, section h3, ' +
        'section p, section .section-label, ' +
        '.product-card, .news-card, .promo-card, ' +
        '.service-card, .category-card, ' +
        '.about-card, .location-card, ' +
        '.requirement-card, .requirements-bottom, ' +
        '.location-section, .footer-section'
    );

    // Tambahkan class animasi
    fadeElements.forEach((element, index) => {

        // Hindari animasi ganda
        if (
            element.classList.contains('no-animation') ||
            element.classList.contains('fade-up') ||
            element.classList.contains('fade-up-card')
        ) {
            return;
        }

        // Kartu mendapatkan animasi khusus
        if (
            element.matches(
                '.product-card, .news-card, .promo-card, ' +
                '.service-card, .category-card, ' +
                '.about-card, .location-card, .requirement-card'
            )
        ) {
            element.classList.add('fade-up-card');

        } else {
            element.classList.add('fade-up');
        }

    });

    // Periksa dukungan browser
    if (!('IntersectionObserver' in window)) {

        document.querySelectorAll(
            '.fade-up, .fade-up-card, .fade-up-small'
        ).forEach(element => {
            element.classList.add('show');
        });

        return;
    }

    // Observer animasi
    const fadeObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('show');

                    // Animasi hanya sekali
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: '0px 0px -35px 0px'
        }
    );

    // Jalankan animasi
    document.querySelectorAll(
        '.fade-up, .fade-up-card, .fade-up-small'
    ).forEach(element => {

        fadeObserver.observe(element);

    });

});
