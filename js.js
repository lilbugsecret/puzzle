const arrImg = ["img/abc.jpg", "img/anh3.jpg", "img/anh4.jpg"];

const img = document.getElementById("image");

let currentIndex = 0;

img.addEventListener("click", () => {
  currentIndex++;

  if (currentIndex >= arrImg.length) {
    currentIndex = 0;
  }

  img.src = arrImg[currentIndex];
});
