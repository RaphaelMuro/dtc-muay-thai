const scheduleTabs = document.querySelectorAll("[data-schedule-tab]");
const schedulePanels = document.querySelectorAll("[data-schedule-panel]");

function showScheduleDay(day) {
  scheduleTabs.forEach((tab) => {
    const isActive = tab.dataset.scheduleTab === day;
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });
  schedulePanels.forEach((panel) => {
    panel.hidden = panel.dataset.schedulePanel !== day;
  });
}

scheduleTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => showScheduleDay(tab.dataset.scheduleTab));
  tab.addEventListener("keydown", (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const nextIndex =
      (index + step + scheduleTabs.length) % scheduleTabs.length;
    const nextTab = scheduleTabs[nextIndex];
    nextTab.focus();
    showScheduleDay(nextTab.dataset.scheduleTab);
  });
});

const weekday = new Date().getDay();
const todayTab = scheduleTabs[weekday - 1];
if (todayTab) showScheduleDay(todayTab.dataset.scheduleTab);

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
