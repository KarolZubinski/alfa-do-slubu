"use strict";

const photos = Array.from(document.querySelectorAll("[data-photo]"))
  .sort((a, b) => Number(a.dataset.photo) - Number(b.dataset.photo));
const viewer = document.querySelector("#viewer");
const fullPhoto = document.querySelector("#large-photo");
const status = document.querySelector("#photo-status");
const showAll = document.querySelector("#all-photos");
let current = 0;

function showPhoto(index) {
  current = (index + photos.length) % photos.length;
  const link = photos[current];
  fullPhoto.src = link.href;
  fullPhoto.alt = link.querySelector("img").alt;
  status.textContent = (current + 1) + " / " + photos.length;
}

if (typeof viewer.showModal === "function") {
  function openViewer(index) {
    showPhoto(index);
    viewer.showModal();
  }
  photos.forEach((link, index) => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openViewer(index);
    });
  });
  showAll.hidden = false;
  const linkedPhoto = photos.findIndex(link => "#" + link.id === location.hash);
  if (linkedPhoto >= 0) openViewer(linkedPhoto);
  showAll.addEventListener("click", () => openViewer(0));
  viewer.querySelector(".close").addEventListener("click", () => viewer.close());
  document.querySelector("#prev").addEventListener("click", () => showPhoto(current - 1));
  document.querySelector("#next").addEventListener("click", () => showPhoto(current + 1));
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(current + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
}
