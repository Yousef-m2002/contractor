// هنولد 100 صورة شكلية
const images = Array.from({ length: 100 }, (_, i) => `https://picsum.photos/300/200?random=${i}`);

const imagesContainer = document.querySelector('.images');
const pageNumber = document.getElementById('pageNumber');

let currentPage = 1;
const perPage = 32; 
const totalPages = Math.ceil(images.length / perPage);

function renderImages() {
  imagesContainer.innerHTML = "";

  const start = (currentPage - 1) * perPage;
  const end = start + perPage;

  const currentImages = images.slice(start, end);

  currentImages.forEach(src => {
    // container div
    const wrapper = document.createElement("div");
    wrapper.classList.add("img-wrapper");

    // image
    const img = document.createElement("img");
    img.src = src;

    wrapper.appendChild(img);
    imagesContainer.appendChild(wrapper);
  });

  pageNumber.textContent = ` ${currentPage} of ${totalPages}`;

  document.getElementById("prevBtn").disabled = currentPage === 1;
  document.getElementById("nextBtn").disabled = currentPage === totalPages;
}

document.getElementById("prevBtn").onclick = () => {
  if (currentPage > 1) {
    currentPage--;
    renderImages();
  }
};

document.getElementById("nextBtn").onclick = () => {
  if (currentPage < totalPages) {
    currentPage++;
    renderImages();
  }
};

renderImages();
