const filterButtons = document.querySelectorAll("[data-filter]");
const days = document.querySelectorAll("[data-week] .day");

function filterSchedule(type) {
  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === type));
  });
  days.forEach((day) => {
    const slots = day.querySelectorAll(".slot");
    let visibleSlots = 0;
    slots.forEach((slot) => {
      slot.hidden = type !== "all" && slot.dataset.type !== type;
      if (!slot.hidden) visibleSlots += 1;
    });
    day.querySelector(".day__empty").hidden = visibleSlots > 0;
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => filterSchedule(button.dataset.filter));
});

const today = String(new Date().getDay());
days.forEach((day) => {
  day.classList.toggle("is-today", day.dataset.day === today);
});

const gallerySection = document.querySelector("[data-gallery]");
const galleryTrack = document.querySelector("[data-gallery-track]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let galleryDistance = 0;
let galleryFrame = 0;

function updateGalleryPosition() {
  galleryFrame = 0;
  const scrolled = -gallerySection.getBoundingClientRect().top;
  const progress = Math.min(Math.max(scrolled / galleryDistance, 0), 1);
  galleryTrack.style.transform = `translateX(${-progress * galleryDistance}px)`;
}

function requestGalleryUpdate() {
  if (!galleryFrame) {
    galleryFrame = requestAnimationFrame(updateGalleryPosition);
  }
}

function setupGallery() {
  if (reducedMotion.matches) {
    gallerySection.classList.remove("is-scroll-driven");
    gallerySection.style.height = "";
    galleryTrack.style.transform = "";
    return;
  }
  gallerySection.classList.add("is-scroll-driven");
  galleryDistance = Math.max(
    galleryTrack.scrollWidth - document.documentElement.clientWidth,
    0,
  );
  gallerySection.style.height = `${window.innerHeight + galleryDistance}px`;
  updateGalleryPosition();
}

setupGallery();
window.addEventListener("scroll", requestGalleryUpdate, { passive: true });
window.addEventListener("resize", setupGallery);
window.addEventListener("load", setupGallery);
reducedMotion.addEventListener("change", setupGallery);
