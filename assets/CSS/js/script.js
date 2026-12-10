const navMenu = document.getElementById("navMenu");
const menuToggle = document.getElementById("menuToggle");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    const icon = menuToggle.querySelector("i");
    if (navMenu.classList.contains("active")) {
      icon.classList.replace("fa-bars", "fa-xmark");
    } else {
      icon.classList.replace("fa-xmark", "fa-bars");
    }
  });
}

// DARK MODE - VERSI PALING GAMPANG, TANPA LOCALSTORAGE BIAR GAK ERROR
const darkToggle = document.getElementById("darkToggle");

if (darkToggle) {
  darkToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    if (isDark) {
      darkToggle.textContent = "☀️ Light";
    } else {
      darkToggle.textContent = "🌙 Dark";
    }
  });
}

if (navMenu && menuToggle) {
  document.querySelectorAll("#navMenu a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      const icon = menuToggle.querySelector("i");
      if (icon) icon.classList.replace("fa-xmark", "fa-bars");
    });
  });
}

// ================= HALAMAN PENGALAMAN - FILTER =================
// Buat filter Muncak / Futsal / Pondok di pengalaman.html
function filterExp(cat, btn) {
  // Ganti tombol yang aktif
  document.querySelectorAll(".exp-filter button").forEach((b) => {
    b.classList.remove("active");
  });
  if (btn) btn.classList.add("active");

  // Tampilkan / sembunyikan card sesuai kategori
  document.querySelectorAll(".exp-card").forEach((card) => {
    if (cat === "all" || card.dataset.cat === cat) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}
// FILTER + MODAL PENGALAMAN
function filterExp(cat, btn) {
  document
    .querySelectorAll(".exp-filter button")
    .forEach((b) => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  document.querySelectorAll(".exp-card").forEach((card) => {
    card.style.display =
      cat === "all" || card.dataset.cat === cat ? "block" : "none";
  });
}

const modal = document.getElementById("expModal");
const modalImg = document.getElementById("modalImg");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalDate = document.getElementById("modalDate");
const modalDesc = document.getElementById("modalDesc");
const modalClose = document.getElementById("modalClose");

document.querySelectorAll(".exp-card").forEach((card) => {
  const img = card.querySelector("img");
  const btn = card.querySelector(".lihat-btn");
  const bukaModal = () => {
    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modalTag.textContent = card.querySelector(".exp-tag").textContent;
    modalTag.className =
      "exp-tag " + card.querySelector(".exp-tag").classList[1];
    modalTitle.textContent = card.querySelector("h3").textContent;
    modalDate.innerHTML = card.querySelector(".exp-date").innerHTML;
    modalDesc.textContent = card.querySelector("p").textContent;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  };
  if (img) img.addEventListener("click", bukaModal);
  if (btn) btn.addEventListener("click", bukaModal);
});

function tutupModal() {
  modal.classList.remove("open");
  document.body.style.overflow = "";
}
if (modalClose) modalClose.addEventListener("click", tutupModal);
if (modal)
  modal.addEventListener("click", (e) => {
    if (e.target === modal) tutupModal();
  });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") tutupModal();
});
