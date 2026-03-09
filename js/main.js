// =========================
// BURGER MENU
// =========================

const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav__link");

function closeMenu() {
  if (!burger || !nav) return;

  nav.classList.remove("nav--open");
  burger.classList.remove("burger--active");
  burger.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

if (burger && nav) {
  burger.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("nav--open");
    burger.classList.toggle("burger--active");
    burger.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    const isClickInsideNav = nav.contains(event.target);
    const isClickOnBurger = burger.contains(event.target);

    if (!isClickInsideNav && !isClickOnBurger && nav.classList.contains("nav--open")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("nav--open")) {
      closeMenu();
    }
  });
}

// =========================
// PROJECT MODAL
// =========================

const modal = document.querySelector("#project-modal");
const modalOverlay = document.querySelector(".modal__overlay");
const modalClose = document.querySelector(".modal__close");
const modalTriggers = document.querySelectorAll("[data-modal]");

const modalTitle = document.querySelector(".modal__title");
const modalText = document.querySelector(".modal__text");
const modalStack = document.querySelector(".modal__stack");
const modalLink = document.querySelector(".modal__link");
const modalImage = document.querySelector(".modal__image");

const modalPrev = document.querySelector(".modal__nav--prev");
const modalNext = document.querySelector(".modal__nav--next");

let currentImages = [];
let currentImageIndex = 0;

function renderModalImage() {
  if (!modalImage || !currentImages.length) return;

  modalImage.src = currentImages[currentImageIndex];
  modalImage.alt = `${modalTitle.textContent} — скрин ${currentImageIndex + 1}`;
}

function openModal() {
  if (!modal) return;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  if (!modal) return;

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function fillModal(trigger) {
  if (
    !modalTitle ||
    !modalText ||
    !modalStack ||
    !modalLink ||
    !modalImage
  ) {
    return;
  }

  const title = trigger.dataset.title || "";
  const description = trigger.dataset.description || "";
  const stack = trigger.dataset.stack || "";
  const link = trigger.dataset.link || "#";
  const images = trigger.dataset.images || "";

  modalTitle.textContent = title;
  modalText.textContent = description;
  modalLink.href = link;

  modalStack.innerHTML = "";

  stack
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalStack.appendChild(li);
    });

  currentImages = images
    .split(",")
    .map((img) => img.trim())
    .filter(Boolean);

  currentImageIndex = 0;

  if (currentImages.length > 0) {
    renderModalImage();
  } else {
    modalImage.src = "";
    modalImage.alt = "";
  }

  const hasMultipleImages = currentImages.length > 1;

  if (modalPrev) {
    modalPrev.style.display = hasMultipleImages ? "flex" : "none";
  }

  if (modalNext) {
    modalNext.style.display = hasMultipleImages ? "flex" : "none";
  }
}

if (modal && modalTriggers.length) {
  modalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      fillModal(trigger);
      openModal();
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", closeModal);
  }

  document.addEventListener("keydown", (event) => {
    const isModalOpen = modal.classList.contains("is-open");

    if (event.key === "Escape" && isModalOpen) {
      closeModal();
    }

    if (event.key === "ArrowLeft" && isModalOpen && currentImages.length > 1) {
      currentImageIndex =
        currentImageIndex === 0 ? currentImages.length - 1 : currentImageIndex - 1;
      renderModalImage();
    }

    if (event.key === "ArrowRight" && isModalOpen && currentImages.length > 1) {
      currentImageIndex =
        currentImageIndex === currentImages.length - 1 ? 0 : currentImageIndex + 1;
      renderModalImage();
    }
  });

  if (modalPrev) {
    modalPrev.addEventListener("click", () => {
      if (currentImages.length <= 1) return;

      currentImageIndex =
        currentImageIndex === 0 ? currentImages.length - 1 : currentImageIndex - 1;
      renderModalImage();
    });
  }

  if (modalNext) {
    modalNext.addEventListener("click", () => {
      if (currentImages.length <= 1) return;

      currentImageIndex =
        currentImageIndex === currentImages.length - 1 ? 0 : currentImageIndex + 1;
      renderModalImage();
    });
  }
}
// =========================
// IMAGE LIGHTBOX
// =========================

const lightbox = document.querySelector("#image-lightbox");
const lightboxOverlay = document.querySelector(".image-lightbox__overlay");
const lightboxClose = document.querySelector(".image-lightbox__close");
const lightboxImg = document.querySelector(".image-lightbox__img");
const lightboxPrev = document.querySelector(".image-lightbox__nav--prev");
const lightboxNext = document.querySelector(".image-lightbox__nav--next");

function renderLightboxImage() {
  if (!lightboxImg || !currentImages.length) return;

  lightboxImg.src = currentImages[currentImageIndex];
  lightboxImg.alt = `${modalTitle.textContent} — скрин ${currentImageIndex + 1}`;

  const hasMultipleImages = currentImages.length > 1;

  if (lightboxPrev) {
    lightboxPrev.style.display = hasMultipleImages ? "flex" : "none";
  }

  if (lightboxNext) {
    lightboxNext.style.display = hasMultipleImages ? "flex" : "none";
  }
}

function openLightbox() {
  if (!lightbox || !currentImages.length) return;

  renderLightboxImage();
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  if (!lightbox || !lightboxImg) return;

  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImg.src = "";
  lightboxImg.alt = "";
}

function showPrevLightboxImage() {
  if (currentImages.length <= 1) return;

  currentImageIndex =
    currentImageIndex === 0 ? currentImages.length - 1 : currentImageIndex - 1;

  renderLightboxImage();
  renderModalImage();
}

function showNextLightboxImage() {
  if (currentImages.length <= 1) return;

  currentImageIndex =
    currentImageIndex === currentImages.length - 1 ? 0 : currentImageIndex + 1;

  renderLightboxImage();
  renderModalImage();
}

if (modalImage && lightbox) {
  modalImage.addEventListener("click", () => {
    if (!currentImages.length) return;
    openLightbox();
  });
}

if (lightboxOverlay) {
  lightboxOverlay.addEventListener("click", closeLightbox);
}

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (lightboxPrev) {
  lightboxPrev.addEventListener("click", showPrevLightboxImage);
}

if (lightboxNext) {
  lightboxNext.addEventListener("click", showNextLightboxImage);
}

document.addEventListener("keydown", (event) => {
  if (!lightbox || !lightbox.classList.contains("is-open")) return;

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowLeft") {
    showPrevLightboxImage();
  }

  if (event.key === "ArrowRight") {
    showNextLightboxImage();
  }
});