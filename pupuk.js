
/* ==================================
   DATA PENERIMA PUPUK
================================== */

const fertilizerData = {

    "gempol-cablek": [
        {
            nama: "BELUM ADA",
            urea: 0,
            phonska: 0,
            bisaDiambil: false
        },
    ],

    "kentong": [
        {
            nama: "BELUM ADA",
            urea: 0,
            phonska: 0,
            bisaDiambil: false
        }
    ],

    "kedungsoko": [
        {
            nama: "BELUM ADA",
            urea: 0,
            phonska: 0,
            bisaDiambil: false
        }
    ],

    "dungbengkah": [
        {
            nama: "BELUM ADA",
            urea: 0,
            phonska: 0,
            bisaDiambil: false
        }
    ]

};


/* ==================================
   NAMA LOKASI
================================== */

const locationNames = {
    "gempol-cablek": "Gempol Cablek",
    "kentong": "Kentong",
    "kedungsoko": "Kedungsoko",
    "dungbengkah": "Dungbengkah"
};


/* ==================================
   AMBIL ELEMENT HTML
================================== */

const locationPage = document.getElementById("locationPage");
const dataPage = document.getElementById("dataPage");

const locationTitle = document.getElementById("locationTitle");
const dataTable = document.getElementById("dataTable");
const searchName = document.getElementById("searchName");
const emptyMessage = document.getElementById("emptyMessage");

const totalPenerima = document.getElementById("totalPenerima");
const totalJenis = document.getElementById("totalJenis");
const totalKg = document.getElementById("totalKg");

const backButton = document.getElementById("backButton");


/* ==================================
   DATA AKTIF
================================== */

let currentData = [];


/* ==================================
   TAMPILKAN HALAMAN DATA
================================== */

function showDataPage(location) {

    if (!fertilizerData[location]) {
        locationPage.style.display = "block";
        dataPage.style.display = "none";
        return;
    }

    currentData = fertilizerData[location];

    locationPage.style.display = "none";
    dataPage.style.display = "block";

    locationTitle.textContent = locationNames[location];

    searchName.value = "";

    // Total penerima
    totalPenerima.textContent = currentData.length;

    // Total jenis pupuk
    totalJenis.textContent = 2;

    // Total seluruh Kg Urea + Phonska
    const jumlahKg = currentData.reduce((total, item) => {
        return total +
            Number(item.urea || 0) +
            Number(item.phonska || 0);
    }, 0);

    totalKg.textContent = jumlahKg.toLocaleString("id-ID");

    renderTable(currentData);
}


/* ==================================
   TAMPILKAN TABEL
================================== */

function renderTable(data) {

    dataTable.innerHTML = "";

    if (data.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    data.forEach((item, index) => {

        const row = document.createElement("tr");

        // Nomor
        const nomor = document.createElement("td");
        nomor.textContent = index + 1;

        // Nama
        const nama = document.createElement("td");
        nama.textContent = item.nama;

        // Urea
        const urea = document.createElement("td");
        urea.textContent = Number(item.urea || 0) + " Kg";

        // Phonska
        const phonska = document.createElement("td");
        phonska.textContent = Number(item.phonska || 0) + " Kg";

        // Status
        const status = document.createElement("td");
        const badge = document.createElement("span");

        badge.classList.add("status-badge");

        if (item.bisaDiambil === true) {
            badge.classList.add("status-yes");
            badge.textContent = "✓ Bisa Diambil";
        } else {
            badge.classList.add("status-no");
            badge.textContent = "✕ Tidak";
        }

        status.appendChild(badge);

        row.appendChild(nomor);
        row.appendChild(nama);
        row.appendChild(urea);
        row.appendChild(phonska);
        row.appendChild(status);

        dataTable.appendChild(row);

    });
}


/* ==================================
   PENCARIAN NAMA
================================== */

searchName.addEventListener("input", function () {

    const keyword = this.value.toLowerCase().trim();

    const filteredData = currentData.filter(item => {
        return item.nama.toLowerCase().includes(keyword);
    });

    renderTable(filteredData);

});


/* ==================================
   TOMBOL KEMBALI
================================== */

backButton.addEventListener("click", function () {

    locationPage.style.display = "block";
    dataPage.style.display = "none";

    searchName.value = "";

    // Hapus parameter lokasi dari URL
    window.history.pushState({}, "", "pupuk.html");

});


/* ==================================
   CEK LOKASI DARI URL
================================== */

const urlParams = new URLSearchParams(window.location.search);
const selectedLocation = urlParams.get("lokasi");

if (selectedLocation) {
    showDataPage(selectedLocation);
}


/* ==================================
   TAHUN FOOTER
================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();

    /* =====================================
   ANIMASI FADE UP SAAT SCROLL
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const elements = document.querySelectorAll(`
        .main-navbar,
        .hero-section,
        .section-heading,
        .location-card,
        .data-heading,
        .summary-card,
        .data-card,
        .catalog-note,
        .footer
    `);

    elements.forEach((element, index) => {
        element.classList.add("fade-up");

        if (index % 4 === 1) {
            element.classList.add("fade-delay-1");
        } else if (index % 4 === 2) {
            element.classList.add("fade-delay-2");
        } else if (index % 4 === 3) {
            element.classList.add("fade-delay-3");
        }
    });

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    elements.forEach(element => {
        observer.observe(element);
    });

});