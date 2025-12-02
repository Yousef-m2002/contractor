const track = document.getElementById("sliderTrack");

const totalImages = 16;
for (let i = 1; i <= totalImages; i++) {
  const img = document.createElement("img");
  img.src = `../assets//images/bobvila (1).webp`;
  track.appendChild(img);
}

let position = 0;
let isDown = false;
let startX;
let scrollLeft;
const speed = 1.2;

function autoSlide() {
  const imgWidth = track.querySelector("img").clientWidth + 20;
  position -= imgWidth;
  track.style.transform = `translateX(${position}px)`;

  const maxScroll = -(track.scrollWidth - track.clientWidth);
  if (position <= maxScroll) position = 0;

  setTimeout(autoSlide, 3000);
}
autoSlide();

track.addEventListener("mousedown", (e) => {
  isDown = true;
  startX = e.pageX - track.offsetLeft;
  scrollLeft = position;
  track.style.cursor = "grabbing";
});

addEventListener("mouseup", () => {
  isDown = false;
  track.style.cursor = "grab";
});

addEventListener("mousemove", (e) => {
  if (!isDown) return;
  const x = e.pageX - track.offsetLeft;
  const walk = x - startX;
  position = scrollLeft + walk;
  track.style.transform = `translateX(${position}px)`;
});

/////////////////////////
const tracks = document.getElementById("track");
const dots = document.getElementById("dots");
const visible = 3;
const moveStep = 1;
let currents = 0;

const total = document.querySelectorAll(".comment").length;
const maxIndex = total - visible;

// CREATE DOTS
for (let i = 0; i <= maxIndex; i++) {
  const d = document.createElement("div");
  d.className = "dot" + (i === 0 ? " active" : "");
  d.dataset.index = i;
  dots.appendChild(d);
}

// GET REAL CARD WIDTH INCLUDING MARGINS
function getCardWidth() {
  const card = document.querySelector(".comment");
  const styles = window.getComputedStyle(card);
  const margin = parseFloat(styles.marginLeft) + parseFloat(styles.marginRight);
  return card.getBoundingClientRect().width + margin;
}

function updateSlider() {
  const cardWidth = getCardWidth();
  tracks.style.transform = `translateX(-${cardWidth * currents}px)`;

  document
    .querySelectorAll(".dot")
    .forEach((dot) => dot.classList.remove("active"));
  document
    .querySelector(`.dot[data-index="${currents}"]`)
    .classList.add("active");
}

document.getElementById("next").onclick = () => {
  if (currents < maxIndex) currents += moveStep;
  updateSlider();
};

document.getElementById("prev").onclick = () => {
  if (currents > 0) currents -= moveStep;
  updateSlider();
};

document.querySelectorAll(".dot").forEach((d) => {
  d.onclick = () => {
    currents = Number(d.dataset.index);
    updateSlider();
  };
});
////////////////////