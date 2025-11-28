/* ---------- data terjemahan ---------- */
const i18n = {
  id: {
    nav_downloader: "Downloader",
    nav_howto: "Cara Penggunaan",
    nav_about: "Tentang",
    title: "TikTok Save by Ivan",
    subtitle: "Tanpa watermark • Cepat • Gratis",
    input_placeholder: "Tempel tautan TikTok di sini...",
    download_btn: "Unduh Video",
    howto_title: "Cara Penggunaan",
    howto_1: "Buka aplikasi TikTok → pilih video → tombol Bagikan → Salin Tautan.",
    howto_2: "Kembali ke halaman ini, tempel tautan pada kolom input.",
    howto_3: "Klik “Unduh Video” dan tunggu proses selesai.",
    about_title: "Tentang",
    about_desc:
      "TikTok Save by Ivan adalah tools ringan untuk mengunduh video TikTok tanpa watermark. Dibuat oleh Ivan sebagai proyek open-source, tidak perlu instalasi aplikasi.",
    status_processing: "Memproses...",
    status_downloading: "Mengunduh...",
    status_failed: "Gagal. Tautan tidak valid / API terblokir.",
    status_error: "Kesalahan server.",
  },
  en: {
    nav_downloader: "Downloader",
    nav_howto: "How to Use",
    nav_about: "About",
    title: "TikTok Save by Ivan",
    subtitle: "No watermark • Fast • Free",
    input_placeholder: "Paste TikTok link here...",
    download_btn: "Download Video",
    howto_title: "How to Use",
    howto_1: "Open TikTok app → pick a video → Share button → Copy Link.",
    howto_2: "Come back here, paste the link into the input box.",
    howto_3: "Click “Download Video” and wait until finished.",
    about_title: "About",
    about_desc:
      "TikTok Save by Ivan is a lightweight tool to download TikTok videos without watermark. Built by Ivan as an open-source project, no app installation required.",
    status_processing: "Processing...",
    status_downloading: "Downloading...",
    status_failed: "Failed. Link invalid / API blocked.",
    status_error: "Server error.",
  },
};

/* ---------- fungsi ganti bahasa ---------- */
let currentLang = "id";
function applyLang(lang) {
  currentLang = lang;
  document.querySelectorAll("[data-text]").forEach((el) => {
    const key = el.dataset.text;
    if (i18n[lang][key]) el.textContent = i18n[lang][key];
  });
  document.querySelectorAll("[data-placeholder]").forEach((el) => {
    const key = el.dataset.placeholder;
    if (i18n[lang][key]) el.placeholder = i18n[lang][key];
  });
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}
document.querySelectorAll(".lang-switch button").forEach((btn) => {
  btn.addEventListener("click", () => applyLang(btn.dataset.lang));
});

/* ---------- fungsi tab ---------- */
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;
    tabButtons.forEach((b) => b.classList.toggle("active", b === btn));
    tabContents.forEach((c) => c.classList.toggle("active", c.id === target));
  });
});

/* ---------- downloader (tiktok) ---------- */
document.getElementById("download-btn").addEventListener("click", async () => {
  const url = document.getElementById("input-url").value.trim();
  const status = document.getElementById("status");
  if (!url) return (status.textContent = "Masukkan tautan dulu / Please enter a link");
  status.textContent = i18n[currentLang].status_processing;
  try {
    const res = await fetch("https://www.tikwm.com/api/", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded; charset=UTF-8" },
      body: `url=${encodeURIComponent(url)}&hd=1`,
    });
    const data = await res.json();
    if (data.data && data.data.play) {
      status.textContent = i18n[currentLang].status_downloading;
      window.open(data.data.play, "_blank");
    } else {
      status.textContent = i18n[currentLang].status_failed;
    }
  } catch {
    status.textContent = i18n[currentLang].status_error;
  }
});

/* terapkan bahasa awal */
applyLang(currentLang);
