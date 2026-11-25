
document.getElementById("year").textContent =
    new Date().getFullYear();

// Ganti nomor berikut dengan nomor WhatsApp bisnis kamu.
// Gunakan format kode negara, tanpa tanda + atau spasi.
const whatsappNumber = "6283187185595";

const whatsappLink = document.getElementById("whatsapp-link");

whatsappLink.href =
    `https://wa.me/${whatsappNumber}?text=` +
    encodeURIComponent("Halo NexaWeb Studio, saya ingin konsultasi website.");
