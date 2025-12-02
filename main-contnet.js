const content = document.querySelector(".content");
const BOOST = 2.2;

content.addEventListener("wheel", function (e) {
    const rect = content.getBoundingClientRect();
    const fullyVisible = rect.top >= 0 && rect.bottom <= window.innerHeight;
    if (!fullyVisible) {
        window.scrollBy({
            top: e.deltaY * BOOST,
            behavior: "smooth"
        });
        e.preventDefault();
        return;
    }

    const atTop = content.scrollTop === 0;
    const atBottom =
        content.scrollTop + content.clientHeight >= content.scrollHeight;

    if (atTop && e.deltaY < 0) {
        window.scrollBy({
            top: e.deltaY * BOOST,
            behavior: "smooth"
        });
        e.preventDefault();
        return;
    }

    if (atBottom && e.deltaY > 0) {
        window.scrollBy({
            top: e.deltaY * BOOST,
            behavior: "smooth"
        });
        e.preventDefault();
        return;
    }
});


const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const id = entry.target.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);

      if (entry.isIntersecting) {
        navLinks.forEach((l) => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  },
  { threshold: 0.6 }
);

sections.forEach((sec) => observer.observe(sec));



document.querySelectorAll('.feature-toggle').forEach(btn => {
  btn.addEventListener('click', function () {
    this.classList.toggle('active');
  });
});




document.addEventListener("DOMContentLoaded", () => {
  const videoTriggers = document.querySelectorAll(
    ".play-button[data-modal][data-video]"
  );

  videoTriggers.forEach((trigger) => {
    const modal = document.querySelector(trigger.dataset.modal);
    const video = document.querySelector(trigger.dataset.video);
    if (!modal || !video) return;

    const closeBtn = modal.querySelector(".video-close");

    function openVideo() {
      modal.classList.add("active");
      video.currentTime = 0;
      video.play();
    }

    function closeVideo() {
      modal.classList.remove("active");
      video.pause();
      video.currentTime = 0;
    }

    trigger.addEventListener("click", openVideo);

    if (closeBtn) closeBtn.addEventListener("click", closeVideo);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeVideo();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("active")) {
        closeVideo();
      }
    });
  });
});
