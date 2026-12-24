
document.addEventListener("DOMContentLoaded", function () {

    const pageSections = [
        ".main-header",
        ".promo-slider",
        ".catalog-heading",
        ".catalog-stats",
        ".catalog-toolbar",
        ".filter-buttons",
        ".result-information",
        ".catalog-note",
        ".back-home",
        ".footer"
    ];

    // =====================================
    // AKTIFKAN SKELETON SELURUH HALAMAN
    // =====================================

    pageSections.forEach(selector => {
        const element = document.querySelector(selector);

        if (element) {
            element.classList.add("is-loading");
        }
    });

    // =====================================
    // HILANGKAN SKELETON SETELAH HALAMAN SIAP
    // =====================================

    function hidePageSkeleton() {
        pageSections.forEach(selector => {
            const element = document.querySelector(selector);

            if (element) {
                element.classList.remove("is-loading");
                element.classList.add("skeleton-fade-in");
            }
        });
    }

    // Beri waktu agar skeleton terlihat
    window.addEventListener("load", function () {
        setTimeout(hidePageSkeleton, 700);
    });

    // =====================================
    // SKELETON PRODUK BERDASARKAN SCROLL
    // =====================================

    const productContainer = document.getElementById("productContainer");
    const catalogSection = document.getElementById("katalog");

    if (!productContainer || !catalogSection) return;

    let productSkeletonShown = false;
    let productRendered = false;

    function createProductSkeleton(total = 8) {
        productContainer.innerHTML = "";

        for (let i = 0; i < total; i++) {
            const column = document.createElement("div");

            column.className = "col-6 col-md-4 col-lg-3 skeleton-fade-in";

            column.innerHTML = `
                <div class="product-skeleton">
                    <div class="product-skeleton-image"></div>

                    <div class="product-skeleton-info">
                        <div class="product-skeleton-line short"></div>
                        <div class="product-skeleton-line long"></div>
                        <div class="product-skeleton-line medium"></div>
                        <div class="product-skeleton-line price"></div>
                    </div>
                </div>
            `;

            productContainer.appendChild(column);
        }
    }

    function startProductSkeleton() {
        if (productSkeletonShown) return;

        productSkeletonShown = true;

        createProductSkeleton(8);

        setTimeout(function () {

            // Jalankan fungsi render milik produk.js
            if (typeof window.renderProducts === "function") {
                window.renderProducts();
                productRendered = true;
            }

        }, 900);
    }

    // =====================================
    // OBSERVER SCROLL
    // =====================================

    const productObserver = new IntersectionObserver(function (entries) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                startProductSkeleton();
                productObserver.disconnect();
            }

        });

    }, {
        root: null,
        rootMargin: "0px 0px 200px 0px",
        threshold: 0
    });

    productObserver.observe(catalogSection);

});

document.addEventListener("DOMContentLoaded", function () {

    const navbar = document.querySelector(".main-header");

    if (navbar) {
        navbar.classList.add("is-loading");
    }

    window.addEventListener("load", function () {
        setTimeout(function () {
            if (navbar) {
                navbar.classList.remove("is-loading");
            }
        }, 1800);
    });

});