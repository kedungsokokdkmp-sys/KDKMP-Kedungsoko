
document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // ELEMENT HALAMAN
    // ======================================

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    const searchInput = document.getElementById("searchNews");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const newsCards = document.querySelectorAll(".news-card");
    const emptyMessage = document.getElementById("emptyMessage");

    const newsGrid = document.getElementById("newsGrid");

    let activeFilter = "semua";

    // ======================================
    // MENU NAVIGASI HP
    // ======================================

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("show");

            const isOpen = navMenu.classList.contains("show");

            menuToggle.textContent = isOpen ? "✕" : "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

        });

        document.querySelectorAll(".nav-menu a").forEach(link => {

            link.addEventListener("click", function () {

                navMenu.classList.remove("show");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }

    // ======================================
    // SKELETON BAGIAN HALAMAN
    // ======================================

    const pageSections = [
        ".header",
        ".news-hero",
        ".section-heading",
        ".news-tools",
        ".featured-news",
        ".footer"
    ];

    pageSections.forEach(selector => {

        const element = document.querySelector(selector);

        if (element) {
            element.classList.add("is-loading");
        }

    });

    // ======================================
    // HILANGKAN SKELETON HALAMAN
    // ======================================

    function hidePageSkeleton() {

        pageSections.forEach(selector => {

            const element = document.querySelector(selector);

            if (element) {

                element.classList.remove("is-loading");

                element.classList.add("loading-fade-in");

            }

        });

    }

    // ======================================
    // FADE UP OBSERVER
    // ======================================

    const fadeObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("fade-up-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px"
        }
    );

    function observeFadeUp(element) {

        if (!element) return;

        element.classList.remove("fade-up-visible");

        fadeObserver.observe(element);

    }

    // ======================================
    // SKELETON DAFTAR BERITA
    // ======================================

    let skeletonStarted = false;

    function createNewsSkeleton() {

        if (!newsGrid || skeletonStarted) return;

        skeletonStarted = true;

        const skeletonWrapper = document.createElement("div");

        skeletonWrapper.className = "news-skeleton-wrapper";

        skeletonWrapper.innerHTML = Array.from(
            { length: Math.max(1, Math.min(newsCards.length, 6)) },
            () => `
                <div class="news-skeleton-card">
                    <div class="news-skeleton news-skeleton-photo"></div>

                    <div class="news-skeleton-body">
                        <div class="news-skeleton news-skeleton-line short"></div>
                        <div class="news-skeleton news-skeleton-line title"></div>
                        <div class="news-skeleton news-skeleton-line long"></div>
                        <div class="news-skeleton news-skeleton-line long"></div>
                        <div class="news-skeleton news-skeleton-line medium"></div>
                    </div>
                </div>
            `
        ).join("");

        // Simpan kondisi tampilan awal
        newsCards.forEach(card => {
            card.style.display = "none";
        });

        newsGrid.appendChild(skeletonWrapper);

        // Tampilkan skeleton sementara
        setTimeout(function () {

            skeletonWrapper.classList.add("hide");

            setTimeout(function () {

                skeletonWrapper.remove();

                newsCards.forEach(card => {

                    card.style.display = "";

                    card.classList.add("fade-up");

                    observeFadeUp(card);

                });

                filterNews();

            }, 400);

        }, 1000);

    }

    // ======================================
    // OBSERVER SCROLL UNTUK DAFTAR BERITA
    // ======================================

    if (newsGrid) {

        const newsObserver = new IntersectionObserver(
            function (entries) {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        createNewsSkeleton();

                        newsObserver.disconnect();

                    }

                });

            },
            {
                rootMargin: "0px 0px 150px 0px",
                threshold: 0
            }
        );

        newsObserver.observe(newsGrid);

    }

    // ======================================
    // PENCARIAN DAN FILTER BERITA
    // ======================================

    function filterNews() {

        const keyword = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        let visibleCount = 0;

        newsCards.forEach(card => {

            const title = (
                card.dataset.title || ""
            ).toLowerCase();

            const category = (
                card.dataset.category || ""
            ).toLowerCase();

            const content = card.textContent.toLowerCase();

            const matchesSearch =
                title.includes(keyword) ||
                content.includes(keyword);

            const matchesFilter =
                activeFilter === "semua" ||
                activeFilter === category;

            const show = matchesSearch && matchesFilter;

            card.style.display = show ? "" : "none";

            if (show) {

                visibleCount++;

                if (skeletonStarted) {
                    card.classList.add("fade-up");
                    observeFadeUp(card);
                }

            }

        });

        if (emptyMessage) {

            emptyMessage.style.display =
                visibleCount === 0 ? "block" : "none";

        }

    }

    // ======================================
    // EVENT PENCARIAN
    // ======================================

    if (searchInput) {

        searchInput.addEventListener("input", filterNews);

    }

    // ======================================
    // EVENT FILTER
    // ======================================

    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            activeFilter = (
                this.dataset.filter || "semua"
            ).toLowerCase();

            filterNews();

        });

    });

    // ======================================
    // SKELETON BAGIAN ATAS
    // ======================================

    const pageReady = function () {

        setTimeout(hidePageSkeleton, 700);

    };

    if (document.readyState === "complete") {

        pageReady();

    } else {

        window.addEventListener("load", pageReady, {
            once: true
        });

    }

    // ======================================
    // FADE UP BERITA UTAMA
    // ======================================

    const featuredNews = document.querySelector(".featured-news");

    if (featuredNews) {

        featuredNews.classList.add("fade-up");

        observeFadeUp(featuredNews);

    }

});

document.addEventListener("DOMContentLoaded", function () {

    const searchBox = document.querySelector(".news-tools");

    if (!searchBox) return;

    searchBox.classList.add("is-loading");

    window.addEventListener("load", function () {
        setTimeout(function () {
            searchBox.classList.remove("is-loading");
        }, 1500);
    });

});