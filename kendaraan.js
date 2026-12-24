document.addEventListener("DOMContentLoaded", function () {

    // TAHUN FOOTER
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // ELEMEN ANIMASI
    const elements = document.querySelectorAll(
        ".navbar-kopdes, .hero, .section-heading, .vehicle-card, .footer"
    );

    // ANIMASI AWAL
    elements.forEach((element, index) => {

        element.classList.add("fade-up");

        element.style.transitionDelay = (index * 0.1) + "s";

    });

    // TAMPILKAN ELEMEN
    setTimeout(() => {

        elements.forEach(element => {
            element.classList.add("show");
        });

    }, 100);

});