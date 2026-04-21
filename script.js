// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Memberikan log pada konsol saat halaman dimuat
    console.log("Struktur navigasi siap digunakan.");

    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            // Mencegah reload halaman untuk kebutuhan demo praktikum
            e.preventDefault();
            alert('Terima kasih! Data formulir Anda berhasil dikirim.');
        });
    }
});