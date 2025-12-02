const track = document.getElementById("sliderTrack");

const totalImages = 16;
for (let i = 1; i <= totalImages; i++) {
  const img = document.createElement("img");
  img.src = `../assets/images/bobvila (1).webp`;
  track.appendChild(img);
}


for (let i = 1; i <= totalImages; i++) {
  const img = document.createElement("img");
  img.src = `../assets/images/bobvila (1).webp`;
  track.appendChild(img);
}

let position = 0;
const speed = 1;

function autoSlide() {
  position -= speed;
  const maxScroll = -(track.scrollWidth / 2); 

  if (position <= maxScroll) {
    position = 0; 
  }

  track.style.transform = `translateX(${position}px)`;
  requestAnimationFrame(autoSlide);
}

autoSlide();

let isDown = false;
let startX;
let scrollLeft;

track.addEventListener("mousedown", (e) => {
  isDown = true;
  startX = e.pageX - track.offsetLeft;
  scrollLeft = position;
  track.style.cursor = "grabbing";
});

document.addEventListener("mouseup", () => {
  isDown = false;
  track.style.cursor = "grab";
});

document.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  const x = e.pageX - track.offsetLeft;
  const walk = x - startX;
  position = scrollLeft + walk;
  track.style.transform = `translateX(${position}px)`;
});
