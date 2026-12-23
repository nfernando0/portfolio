// ===== Tahun Footer Otomatis =====
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ===== Tema Gelap / Terang =====
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme) {
  root.setAttribute("data-theme", savedTheme);
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  root.setAttribute("data-theme", "dark");
}

themeToggle?.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme", next);
});

// ===== Menu Mobile =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

// ===== Efek Border Navbar Saat Scroll =====
const navbar = document.getElementById("navbar");
window.addEventListener(
  "scroll",
  () => {
    navbar?.classList.toggle("scrolled", window.scrollY > 12);
  },
  { passive: true }
);

// ===== Filter Proyek =====
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    filterBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    projectCards.forEach((card) => {
      const match = filter === "semua" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// ===== Salin Email =====
const copyEmailBtn = document.getElementById("copyEmail");
const emailText = document.getElementById("emailText");

copyEmailBtn?.addEventListener("click", async () => {
  const email = emailText?.textContent?.trim();
  if (!email) return;

  try {
    await navigator.clipboard.writeText(email);
    const original = copyEmailBtn.textContent;
    copyEmailBtn.textContent = "Tersalin!";
    setTimeout(() => {
      copyEmailBtn.textContent = original;
    }, 1800);
  } catch {
    copyEmailBtn.textContent = "Gagal";
    setTimeout(() => {
      copyEmailBtn.textContent = "Salin";
    }, 1800);
  }
});

// ===== Form Kontak (Web3Forms) =====
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

contactForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = "Mohon lengkapi semua kolom sebelum mengirim.";
    formStatus.className = "form-status error";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formStatus.textContent = "Format email belum valid.";
    formStatus.className = "form-status error";
    return;
  }

  const originalText = submitBtn?.textContent || "Kirim Pesan";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Mengirim...";
  }
  formStatus.textContent = "";
  formStatus.className = "form-status";

  try {
    const formData = new FormData(contactForm);
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });
    const result = await response.json();

    if (response.ok && result.success) {
      formStatus.textContent = `Terima kasih, ${name}! Pesan Anda berhasil dikirim.`;
      formStatus.className = "form-status success";
      contactForm.reset();
    } else {
      formStatus.textContent = result.message || "Gagal mengirim pesan. Silakan coba lagi.";
      formStatus.className = "form-status error";
    }
  } catch {
    formStatus.textContent = "Koneksi bermasalah. Periksa internet Anda lalu coba lagi.";
    formStatus.className = "form-status error";
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  }
});

// ===== Animasi Muncul Saat Scroll =====
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// ===== Preview Screenshot Proyek (Lightbox) =====
const galleries = {
  dompetku: {
    title: "Dompetku — Manajemen Keuangan Pribadi",
    items: [
      {
        src: "assets/dompetku.png",
        alt: "Dashboard aplikasi manajemen keuangan pribadi Dompetku",
        caption: "Dashboard Dompetku: ringkasan saldo multi-dompet, arus kas, budget bulan ini, target tabungan, analisa pengeluaran harian, tren 6 bulan, dan catat pengeluaran cepat."
      }
    ]
  },
  twentyfiveseven: {
    title: "Twenty Five Seven",
    items: [
      {
        src: "assets/twentyfiveseven.jpg",
        alt: "Tampilan landing page event Twenty Five Seven",
        caption: "Landing page event Twenty Five Seven (Fashion, Food, Music, Hobbies)."
      }
    ]
  },
  "auto-mom": {
    title: "Auto MOM — Notulen Rapat Otomatis",
    items: [
      {
        src: "assets/auto-mom-setup.png",
        alt: "Form pengaturan meeting pada aplikasi Auto MOM",
        caption: "Halaman pengaturan meeting: metadata rapat, template MOM, bahasa transkripsi, jumlah pembicara, dan tes mikrofon."
      },
      {
        src: "assets/auto-mom-live.png",
        alt: "Workspace transkripsi live pada aplikasi Auto MOM",
        caption: "Workspace rekaman live: transkripsi real-time, pembicara aktif, action items, catatan tambahan, dan HP sebagai mikrofon via QR code."
      }
    ]
  }
};

const lightbox = document.getElementById("lightbox");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxClose = document.getElementById("lightboxClose");

let activeGallery = null;
let activeIndex = 0;

function renderLightbox() {
  if (!activeGallery || !lightbox) return;
  const item = activeGallery.items[activeIndex];
  lightboxTitle.textContent = activeGallery.title;
  lightboxCaption.textContent = item.caption;
  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt;
  const hasMultiple = activeGallery.items.length > 1;
  lightboxPrev.style.visibility = hasMultiple ? "visible" : "hidden";
  lightboxNext.style.visibility = hasMultiple ? "visible" : "hidden";
  lightboxCounter.textContent = hasMultiple ? `${activeIndex + 1} / ${activeGallery.items.length}` : "";
}

function openLightbox(key) {
  const gallery = galleries[key];
  if (!gallery || !lightbox) return;
  activeGallery = gallery;
  activeIndex = 0;
  renderLightbox();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-gallery]").forEach((trigger) => {
  trigger.addEventListener("click", () => openLightbox(trigger.dataset.gallery));
});

lightboxPrev?.addEventListener("click", () => {
  if (!activeGallery) return;
  activeIndex = (activeIndex - 1 + activeGallery.items.length) % activeGallery.items.length;
  renderLightbox();
});

lightboxNext?.addEventListener("click", () => {
  if (!activeGallery) return;
  activeIndex = (activeIndex + 1) % activeGallery.items.length;
  renderLightbox();
});

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.querySelector("[data-close-lightbox]")?.addEventListener("click", closeLightbox);

document.addEventListener("keydown", (e) => {
  if (!lightbox || lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") lightboxPrev?.click();
  if (e.key === "ArrowRight") lightboxNext?.click();
});
