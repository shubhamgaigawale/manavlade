const galleryGrid = document.querySelector("#gallery-grid");
const galleryStatus = document.querySelector("#gallery-status");

const maxImagesToCheck = 60;
let loadedCount = 0;
let missesInRow = 0;
const maxConsecutiveMisses = 6;

function addGalleryItem(src, index) {
  const figure = document.createElement("figure");
  figure.className = "auto-gallery-item";

  const image = document.createElement("img");
  image.src = src;
  image.alt = `Gallery image ${index}`;
  image.loading = "lazy";

  figure.appendChild(image);
  galleryGrid.appendChild(figure);
}

function finishStatus() {
  if (loadedCount > 0) {
    galleryStatus.textContent = `${loadedCount} image${loadedCount === 1 ? "" : "s"} loaded from assets/galary/`;
    return;
  }

  galleryStatus.innerHTML =
    'No gallery images found yet. Add files like <code>1.jpg</code>, <code>2.jpg</code>, <code>3.jpg</code> inside <code>assets/galary/</code>.';
}

function tryImage(index) {
  if (index > maxImagesToCheck || missesInRow >= maxConsecutiveMisses) {
    finishStatus();
    return;
  }

  const tester = new Image();
  const src = `assets/galary/${index}.jpg`;

  tester.onload = () => {
    loadedCount += 1;
    missesInRow = 0;
    addGalleryItem(src, index);
    tryImage(index + 1);
  };

  tester.onerror = () => {
    missesInRow += 1;
    tryImage(index + 1);
  };

  tester.src = src;
}

tryImage(1);
