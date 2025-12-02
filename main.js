let currentLang = localStorage.getItem("lang") || "en";


async function loadNavbar() {
  const placeholder = document.getElementById("navbar-placeholder");
  if (!placeholder) return;

  try {
    const response = await fetch("./navbar.html");
    if (!response.ok) return;

    const html = await response.text();
    placeholder.innerHTML = html;

    
    if (typeof initNavbar === "function") {
      initNavbar();
    }
  } catch (e) {
    console.error("Failed to load navbar:", e);
  }
}


async function loadFooter() {
  const placeholder = document.getElementById("footer-placeholder");
  if (!placeholder) return; 

  try {
    const response = await fetch("./footer.html");
    if (!response.ok) return;

    const html = await response.text();
    placeholder.innerHTML = html;
  } catch (e) {
    console.error("Failed to load footer:", e);
  }
}
async function loadFeatures() {
  const placeholder = document.getElementById("features-section");
  if (!placeholder) return; 

  try {
    const response = await fetch("./feature-component.html");
    if (!response.ok) return;

    const html = await response.text();
    placeholder.innerHTML = html;
  } catch (e) {
    console.error("Failed to load footer:", e);
  }
}

function updateLanguage(lang) {
  const allTranslations = {
    [lang]: {
      ...(typeof navbarTranslations !== "undefined"
        ? navbarTranslations[lang]
        : {}),
      ...(typeof footerTranslations !== "undefined"
        ? footerTranslations[lang]
        : {}),
      ...(typeof homeTranslations !== "undefined"
        ? homeTranslations[lang]
        : {}),
      ...(typeof cartTranslations !== "undefined"
        ? cartTranslations[lang]
        : {}),
    },
  };

  document.querySelectorAll("[data-translate]").forEach((el) => {
    const key = el.getAttribute("data-translate");
    const [section, field] = key.split(".");
    if (
      allTranslations[lang][section] &&
      allTranslations[lang][section][field]
    ) {
      el.textContent = allTranslations[lang][section][field];
    }
  });

  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = lang;

  const switchBtn = document.getElementById("switchLang");
  if (switchBtn) {
    switchBtn.textContent = lang === "ar" ? "EN" : "AR";
  }

  localStorage.setItem("lang", lang);
}

document.addEventListener("DOMContentLoaded", async () => {

  await Promise.all([loadNavbar(), loadFooter() , loadFeatures()]);


  const switchBtn = document.getElementById("switchLang");

  
  updateLanguage(currentLang);

  if (switchBtn) {
    switchBtn.addEventListener("click", () => {
      currentLang = currentLang === "en" ? "ar" : "en";
      updateLanguage(currentLang);
    });
  }
});
