
/* =========================================
   DATA PRODUK KDKMP KEDUNGSOKO
========================================= */

const products = [

    // ===== PRODUK SUBSIDI =====

    {
        name: "Beras SPHP",
        image: "beras.jpeg",
        price: "Rp 59.000",
        unit: "Per 5 Kg",
        type: "subsidi",
        category: "pangan",
        label: "PRODUK PANGAN"
    },
    {
        name: "LPG 3 Kg",
        image: "lpg.jpg",
        price: "Rp 16.000",
        unit: "Per Tabung",
        type: "subsidi",
        category: "energi",
        label: "BAHAN BAKAR"
    },
    {
        name: "Minyak Kita",
        image: "minyak.jpeg",
        price: "Rp 15.700",
        unit: "Per 1 Liter",
        type: "subsidi",
        category: "minyak",
        label: "KEBUTUHAN POKOK"
    },
    {
        name: "Pupuk Urea",
        image: "urea.jpg",
        price: "Rp 1.800",
        unit: "Per Kg",
        type: "subsidi",
        category: "pupuk",
        label: "PUPUK PERTANIAN"
    },
    {
        name: "Pupuk NPK",
        image: "npk.jpg",
        price: "Rp 1.800",
        unit: "Per Kg",
        type: "subsidi",
        category: "pupuk",
        label: "PUPUK PERTANIAN"
    },

    // ===== PRODUK NON SUBSIDI =====

    {
        name: "Teh Pucuk",
        image: "teh.jpeg",
        price: "Rp 4.000",
        unit: "Per Botol",
        type: "non-subsidi",
        category: "minuman",
        label: "PRODUK MINUMAN"
    },
    {
        name: "Le Minerale",
        image: "le.jpeg",
        price: "Rp 3.000",
        unit: "Per Botol",
        type: "non-subsidi",
        category: "minuman",
        label: "PRODUK MINUMAN"
    },
    {
        name: "Cleo Mini",
        image: "cleom.jpg",
        price: "Rp 1.000",
        unit: "220 ML",
        type: "non-subsidi",
        category: "minuman",
        label: "PRODUK MINUMAN"
    },
    {
        name: "Cleo Sedang",
        image: "cleos.jpeg",
        price: "Rp 1.700",
        unit: "500 ML",
        type: "non-subsidi",
        category: "minuman",
        label: "PRODUK MINUMAN"
    },
    {
        name: "Cleo Besar",
        image: "cleob.jpeg",
        price: "Rp 3.000",
        unit: "1 Liter",
        type: "non-subsidi",
        category: "minuman",
        label: "PRODUK MINUMAN"
    },
    {
        name: "Nipis Madu",
        image: "nipismadu.jpeg",
        price: "Rp 5.000",
        unit: "1 Botol",
        type: "non-subsidi",
        category: "minuman",
        label: "PRODUK MINUMAN"
    },
    {
        name: "Hydro Plus",
        image: "hydro.jpg",
        price: "Rp 5.000",
        unit: "1 Botol",
        type: "non-subsidi",
        category: "minuman",
        label: "PRODUK MINUMAN"
    },
    {
        name: "Astor Singles",
        image: "astor.jpeg",
        price: "Rp 1.000",
        unit: "Per 1 Pcs",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Choki Choki Chococashew",
        image: "coki.jpeg",
        price: "Rp 1.000",
        unit: "Per 1 Pcs",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Slai Olai Strawberry",
        image: "Stros.jpeg",
        price: "Rp 2.000",
        unit: "Per 1 Pcs",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Slai Olai Blueberry",
        image: "BlueS.jpeg",
        price: "Rp 2.000",
        unit: "Per 1 Pcs",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Roma Malkist 105G",
        image: "RomaMAB.jpeg",
        price: "Rp 6.400",
        unit: "1 Bungkus",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Roma Malkist Sachet",
        image: "RomaMAM.jpg",
        price: "Rp 1.000",
        unit: "1 Sachet",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Roma Kelapa",
        image: "RomaKlpa.jpg",
        price: "Rp 9.400",
        unit: "1 Bungkus",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Beng Beng",
        image: "BBg.jpg",
        price: "Rp 2.500",
        unit: "Per 1 Pcs",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "SuperStar Triple Choco",
        image: "SuperStar.jpg",
        price: "Rp 1.000",
        unit: "Per 1 Pcs",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Better Vanila Cream",
        image: "better.jpg",
        price: "Rp 2.000",
        unit: "Per 1 Pcs",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Permen Kopiko Susu",
        image: "kopikos.jpg",
        price: "Rp 9.800",
        unit: "Per 1 Bungkus",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK PERMEN"
    },
    {
        name: "Minyak Fortune",
        image: "fortune.jpeg",
        price: "Rp 20.800",
        unit: "Per 1 Liter",
        type: "non-subsidi",
        category: "minyak",
        label: "KEBUTUHAN POKOK"
    },
    {
        name: "Minyak Siip",
        image: "msiip.jpeg",
        price: "Rp 18.800",
        unit: "Per 1 Liter",
        type: "non-subsidi",
        category: "minyak",
        label: "KEBUTUHAN POKOK"
    },
    {
        name: "Wow Spageti Original",
        image: "wow.jpg",
        price: "Rp 2.500",
        unit: "Per 1 Pcs",
        type: "non-subsidi",
        category: "makanan",
        label: "PRODUK MAKANAN"
    },
    {
        name: "Mie Gelas Baso",
        image: "MiBaso.jpg",
        price: "Rp 10.000",
        unit: "Per 1 Renceng",
        type: "non-subsidi",
        category: "makanan",
        label: "PRODUK MAKANAN"
    },
    {
        name: "Mie Gelas Kari",
        image: "MiKari.jpg",
        price: "Rp 10.000",
        unit: "Per 1 Renceng",
        type: "non-subsidi",
        category: "makanan",
        label: "PRODUK MAKANAN"
    },
    {
        name: "Mie Gelas Soto",
        image: "MiSoto.jpg",
        price: "Rp 10.000",
        unit: "Per 1 Renceng",
        type: "non-subsidi",
        category: "makanan",
        label: "PRODUK MAKANAN"
    },
    {
        name: "Mie Gelas Ayam Bawang",
        image: "migelasA.jpeg",
        price: "Rp 10.000",
        unit: "Per 1 Renceng",
        type: "non-subsidi",
        category: "makanan",
        label: "PRODUK MAKANAN"
    }

];


/* =========================================
   ELEMEN HALAMAN PRODUK
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const productContainer = document.getElementById("productContainer");
    const searchInput = document.getElementById("searchProduct");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const emptyMessage = document.getElementById("emptyMessage");
    const resultCount = document.getElementById("resultCount");
    const totalProducts = document.getElementById("totalProducts");
    const resetButton = document.getElementById("resetSearch");

    if (!productContainer) {
        console.warn("Elemen #productContainer tidak ditemukan.");
        return;
    }

    let activeFilter = "semua";
    let fadeObserver = null;


/* =========================================
   CSS SKELETON DAN ANIMASI
========================================= */

    const animationStyle = document.createElement("style");

    animationStyle.textContent = `

        /* SKELETON KARTU PRODUK */

        .product-skeleton {
            height: 100%;
            padding: 12px;
            overflow: hidden;
            border: 1px solid #eeeeee;
            border-radius: 14px;
            background: #ffffff;
        }

        .product-skeleton-image,
        .product-skeleton-line {
            position: relative;
            overflow: hidden;
            background: #eeeeee;
            border-radius: 8px;
        }

        .product-skeleton-image {
            width: 100%;
            height: 170px;
            margin-bottom: 16px;
        }

        .product-skeleton-line {
            height: 12px;
            width: 90%;
            margin-bottom: 11px;
        }

        .product-skeleton-line.medium {
            width: 65%;
        }

        .product-skeleton-line.short {
            width: 40%;
        }

        /* EFEK SHIMMER */

        .product-skeleton-image::after,
        .product-skeleton-line::after,
        .product-image.is-loading::after {
            content: "";
            position: absolute;
            inset: 0;
            background: linear-gradient(
                90deg,
                transparent 0%,
                rgba(255,255,255,.85) 50%,
                transparent 100%
            );
            transform: translateX(-100%);
            animation: productSkeletonShimmer 1.3s infinite;
            pointer-events: none;
        }

        @keyframes productSkeletonShimmer {
            100% {
                transform: translateX(100%);
            }
        }

        /* SKELETON GAMBAR */

        .product-image {
            position: relative;
            width: 100%;
            height: 180px;
            overflow: hidden;
            background: #eeeeee;
            border-radius: 10px;
        }

        .product-image img {
            display: block;
            width: 100%;
            height: 100%;
            object-fit: contain;
            transition: opacity .35s ease;
        }

        .product-image.is-loading img {
            opacity: 0;
        }

        .product-image.image-loaded {
            background: transparent;
        }

        .product-image.image-loaded img {
            opacity: 1;
        }

        .product-image.image-loaded::after {
            display: none;
        }

        /* FADE UP */

        .product-fade-up {
            opacity: 0;
            transform: translateY(25px);
            transition:
                opacity .6s ease,
                transform .6s cubic-bezier(.22, 1, .36, 1);
            transition-delay: var(--fade-delay, 0ms);
        }

        .product-fade-up.is-visible {
            opacity: 1;
            transform: translateY(0);
        }

        /* RESPONSIVE */

        @media (max-width: 575.98px) {
            .product-skeleton-image {
                height: 125px;
            }

            .product-image {
                height: 135px;
            }
        }

        /* AKSESIBILITAS */

        @media (prefers-reduced-motion: reduce) {

            .product-skeleton-image::after,
            .product-skeleton-line::after,
            .product-image.is-loading::after {
                animation: none;
            }

            .product-fade-up {
                opacity: 1;
                transform: none;
                transition: none;
            }

        }

    `;

    document.head.appendChild(animationStyle);


/* =========================================
   SKELETON LOADING KARTU
========================================= */

    function showProductSkeleton(total = 8) {

        let skeletonHTML = "";

        for (let i = 0; i < total; i++) {

            skeletonHTML += `

                <div class="col-6 col-md-4 col-lg-3">

                    <div class="product-skeleton">

                        <div class="product-skeleton-image"></div>

                        <div class="product-skeleton-line medium"></div>

                        <div class="product-skeleton-line"></div>

                        <div class="product-skeleton-line short"></div>

                    </div>

                </div>

            `;

        }

        productContainer.innerHTML = skeletonHTML;

    }


/* =========================================
   OBSERVER FADE UP
========================================= */

    function observeProductCards() {

        const cards = productContainer.querySelectorAll(".product-fade-up");

        if (fadeObserver) {
            fadeObserver.disconnect();
        }

        if (!("IntersectionObserver" in window)) {

            cards.forEach(card => {
                card.classList.add("is-visible");
            });

            return;
        }

        fadeObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -25px 0px"
        });

        cards.forEach((card, index) => {

            const delay = (index % 4) * 90;

            card.style.setProperty("--fade-delay", `${delay}ms`);

            fadeObserver.observe(card);

        });

    }


/* =========================================
   SKELETON GAMBAR PRODUK
========================================= */

    function handleProductImages() {

        const images = productContainer.querySelectorAll(".product-image img");

        images.forEach(img => {

            const wrapper = img.closest(".product-image");

            if (!wrapper) return;

            function imageReady() {

                wrapper.classList.remove("is-loading");

                wrapper.classList.add("image-loaded");

            }

            img.addEventListener("load", imageReady, { once: true });

            img.addEventListener("error", imageReady, { once: true });

            // Gambar sudah selesai dimuat dari cache.
            if (img.complete) {
                imageReady();
            }

        });

    }


/* =========================================
   RENDER PRODUK
========================================= */

    function renderProducts() {

        const keyword = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        const filteredProducts = products.filter(product => {

            const matchSearch =
                product.name.toLowerCase().includes(keyword) ||
                product.category.toLowerCase().includes(keyword) ||
                product.label.toLowerCase().includes(keyword);

            let matchFilter = true;

            switch (activeFilter) {

                case "subsidi":
                    matchFilter = product.type === "subsidi";
                    break;

                case "non-subsidi":
                    matchFilter = product.type === "non-subsidi";
                    break;

                case "minuman":
                    matchFilter = product.category === "minuman";
                    break;

                case "minyak":
                    matchFilter = product.category === "minyak";
                    break;

                case "pupuk":
                    matchFilter = product.category === "pupuk";
                    break;

                default:
                    matchFilter = true;

            }

            return matchSearch && matchFilter;

        });


        /* TAMPILKAN KARTU PRODUK */

        productContainer.innerHTML = filteredProducts.map(product => {

            const labelClass = product.type === "subsidi"
                ? "product-label"
                : "product-label non-subsidi";

            const labelText = product.type === "subsidi"
                ? "SUBSIDI"
                : "NON SUBSIDI";

            return `

                <div class="col-6 col-md-4 col-lg-3 product-fade-up">

                    <article class="product-card">

                        <div class="product-image is-loading">

                            <img
                                src="${product.image}"
                                alt="${product.name}"
                                loading="lazy"
                                onerror="this.onerror=null;this.src='gambar-tidak-tersedia.png';"
                            >

                            <span class="${labelClass}">
                                ${labelText}
                            </span>

                        </div>

                        <div class="product-info">

                            <small>${product.label}</small>

                            <h3>${product.name}</h3>

                            <p class="product-price">
                                ${product.price}
                            </p>

                            <p class="product-unit">
                                ${product.unit}
                            </p>

                        </div>

                    </article>

                </div>

            `;

        }).join("");


        /* JUMLAH PRODUK */

        if (resultCount) {

            resultCount.textContent =
                `Menampilkan ${filteredProducts.length} dari ${products.length} produk`;

        }


        /* PESAN KOSONG */

        if (emptyMessage) {

            emptyMessage.hidden = filteredProducts.length > 0;

        }


        /* ANIMASI FADE UP */

        observeProductCards();


        /* LOADING GAMBAR */

        handleProductImages();

    }


/* =========================================
   FILTER PRODUK
========================================= */

    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            activeFilter = this.dataset.filter || "semua";

            renderProducts();

        });

    });


/* =========================================
   PENCARIAN PRODUK
========================================= */

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            renderProducts();

        });

    }


/* =========================================
   RESET FILTER DAN PENCARIAN
========================================= */

    if (resetButton) {

        resetButton.addEventListener("click", function () {

            if (searchInput) {
                searchInput.value = "";
            }

            activeFilter = "semua";

            filterButtons.forEach(button => {

                button.classList.toggle(
                    "active",
                    button.dataset.filter === "semua"
                );

            });

            renderProducts();

        });

    }


/* =========================================
   TOTAL PRODUK
========================================= */

    if (totalProducts) {

        totalProducts.textContent = products.length;

    }


/* =========================================
   LOADING AWAL HALAMAN
========================================= */

    // Tampilkan skeleton sebelum kartu produk.
    showProductSkeleton(8);

    // Berikan kesempatan browser menggambar skeleton.
    requestAnimationFrame(() => {

        setTimeout(() => {

            // Tampilkan data produk yang sudah tersedia.
            renderProducts();

        }, 600);

    });

});
