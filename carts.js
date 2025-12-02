const cartFeatures = [
  { icon: "bi bi-diagram-3", key: "integrations", fallback: "Integrations" },
  { icon: "bi bi-laptop", key: "dashboard", fallback: "Dashboard" },
  {
    icon: "bi bi-folder2-open",
    key: "documentManagement",
    fallback: "Document Management",
  },
  { icon: "bi bi-eye", key: "easeOfUse", fallback: "Ease of Use" },
  { icon: "bi bi-gear", key: "settings", fallback: "Settings" },
  { icon: "bi bi-headset", key: "support", fallback: "Support" },
];

const cartTranslations = {
  en: {
    cartCards: {
      eyebrow: "More Features!",
      title:
        "All of your project management needs in one easy and affordable tool",
      description:
        "From roles and permissions per user, to integrations, you can be confident in your decision to grow with Contractor Foreman.",
      viewAll: "View All Features",
      testimonial:
        "Contractor Foreman is more intuitively understandable to me and our type of business. They use the same terminology as we do and I feel like everyone that I have spoken with are actually contractors and not just a computer programmer selling their product, but understand how we need to solve our problems.",
      author: "Brian T. (Tower Interiors Group LLC)",
      switch: "Switched from BuilderTREND",
      features: {
        integrations: "Integrations",
        dashboard: "Dashboard",
        documentManagement: "Document Management",
        easeOfUse: "Ease of Use",
        settings: "Settings",
        support: "Support",
      },
    },
  },
  ar: {
    cartCards: {
      eyebrow: "المزيد من المزايا!",
      title: "كل ما تحتاجه لإدارة مشاريعك في أداة واحدة سهلة ومناسبة التكلفة",
      description:
        "من الصلاحيات لكل مستخدم، وحتى التكاملات، يمكنك الوثوق بقرارك للنمو مع Contractor Foreman.",
      viewAll: "عرض جميع المزايا",
      testimonial:
        "برنامج Contractor Foreman أسهل في الفهم بالنسبة لي ولنمط عملنا. يستخدمون نفس المصطلحات التي نستخدمها وأشعر أن كل من تحدثت معهم هم فعلاً مقاولون وليسوا مجرد مبرمجين يبيعون منتجهم، بل يفهمون كيف نحتاج لحل مشكلاتنا.",
      author: "براين ت. (شركة Tower Interiors Group)",
      switch: "انتقل من BuilderTREND",
      features: {
        integrations: "التكاملات",
        dashboard: "لوحة التحكم",
        documentManagement: "إدارة المستندات",
        easeOfUse: "سهولة الاستخدام",
        settings: "الإعدادات",
        support: "الدعم",
      },
    },
  },
};

function renderCartFeatures() {
  const featuresContainer = document.getElementById("cartFeaturesGrid");
  if (!featuresContainer) return;

  featuresContainer.innerHTML = "";

  cartFeatures.forEach(({ icon, key, fallback }) => {
    const item = document.createElement("div");
    item.className = "cart-feature-item";
    item.innerHTML = `
      <i class="${icon}"></i>
      <span data-translate="cartCards.features.${key}">${fallback}</span>
    `;
    featuresContainer.appendChild(item);
  });
}

function renderCartCards() {
  const cardsContainer = document.getElementById("cartCardsGrid");
  if (!cardsContainer) return;

  cardsContainer.innerHTML = "";

  cartCardsData.forEach(({ key, image, fallbackTitle, fallbackText }) => {
    const card = document.createElement("article");
    card.className = "cart-card";
    card.innerHTML = `
      <div class="cart-card-media">
        <img src="${image}" alt="${fallbackTitle}" />
      </div>
      <h3 class="cart-card-title" data-translate="cartCards.cards.${key}.title">
        ${fallbackTitle}
      </h3>
      <p class="cart-card-text" data-translate="cartCards.cards.${key}.text">
        ${fallbackText}
      </p>
    `;
    cardsContainer.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderCartFeatures();
  renderCartCards();
  initCartVideoModal();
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
  