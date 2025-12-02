
document.addEventListener("DOMContentLoaded", () => {

    // -------------------- الداتا --------------------
    const annually = document.querySelector(".annually");
    const quarterly = document.querySelector(".quarterly");

    const prices = {
        annually: {
            basic: "$49/month",
            standard: "$105/month",
            plus: "$166/month",
            pro: "$221/month",
            unlimited: "$332/month"
        },
        quarterly: {
            basic: "$69/month",
            standard: "$129/month",
            plus: "$199/month",
            pro: "$259/month",
            unlimited: "$389/month"
        }
    };

    const descriptions = {
        annually: {
            basic: "Free for 30 days then pay $588 annually at renewal.",
            standard: "Free for 30 days then pay $1,264 annually at renewal.",
            plus: "Free for 30 days then pay $1,897 annually at renewal.",
            pro: "Free for 30 days then pay $2,654 annually at renewal.",
            unlimited: "Free for 30 days then pay $3,964 annually at renewal."
        },
        quarterly: {
            basic: "Free for 30 days then pay $207 quarterly at renewal.",
            standard: "Free for 30 days then pay $387 quarterly at renewal.",
            plus: "Free for 30 days then pay $597 quarterly at renewal.",
            pro: "Free for 30 days then pay $777 quarterly at renewal.",
            unlimited: "Free for 30 days then pay $1,167 quarterly at renewal."
        }
    };

    const priceElements = {
        basic: document.querySelector(".basic-col .plan-price"),
        standard: document.querySelector(".standard-col .plan-price"),
        plus: document.querySelector(".plus-col .plan-price"),
        pro: document.querySelector(".pro-col .plan-price"),
        unlimited: document.querySelector(".unlimited-col .plan-price")
    };

    const descElements = {
        basic: document.querySelector(".basic-col .plan-desc"),
        standard: document.querySelector(".standard-col .plan-desc"),
        plus: document.querySelector(".plus-col .plan-desc"),
        pro: document.querySelector(".pro-col .plan-desc"),
        unlimited: document.querySelector(".unlimited-col .plan-desc")
    };

    // -------------------- بناء نسختين للموبايل --------------------
    const table = document.querySelector(".pricing-table");
    const featureRows = [...table.querySelectorAll("tr.section-row")];
    const sectionHeaders = [...table.querySelectorAll("tr.full-row")];

    function createMobileVersion(planType) {
        const wrapper = document.createElement("div");
        wrapper.className = "mobile-plans";
        wrapper.id = `mobile-${planType}`;

        // Add section title
        const sectionTitle = document.createElement("div");
        sectionTitle.className = "mobile-section-title";
        sectionTitle.textContent = planType.charAt(0).toUpperCase() + planType.slice(1);
        wrapper.appendChild(sectionTitle);

        const planTypes = ["basic", "standard", "plus", "pro", "unlimited"];
        
        planTypes.forEach((planKey, index) => {
            const planName = planKey.charAt(0).toUpperCase() + planKey.slice(1);

            const card = document.createElement("div");
            card.className = "mobile-plan";
            card.dataset.planType = planKey;

            card.innerHTML = `
                <div class="mobile-plan-header">
                      <span class="mobile-price">(${prices[planType][planKey]})</span>
                    <h3>${planName}</h3>
                  
                    <span class="mobile-toggle">+</span>
                </div>
                <div class="mobile-plan-content">
                    <div class="mobile-desc-section">
                        <p class="mobile-plan-desc">${descriptions[planType][planKey]}</p>
                        <a href="#" class="mobile-trial-btn">Start Free Trial</a>
                    </div>
                    <div class="mobile-features-section"></div>
                </div>
            `;

            const featuresSection = card.querySelector(".mobile-features-section");
            let currentSection = "";
            
            featureRows.forEach((row, idx) => {
                // Check if there's a section header before this row
                const prevFullRow = Array.from(table.querySelectorAll("tr.full-row")).find(header => {
                    const headerIdx = Array.from(table.querySelectorAll("tr")).indexOf(header);
                    const rowIdx = Array.from(table.querySelectorAll("tr")).indexOf(row);
                    return headerIdx < rowIdx && (idx === 0 || headerIdx > Array.from(table.querySelectorAll("tr")).indexOf(featureRows[idx - 1]));
                });

                if (prevFullRow) {
                    const sectionName = prevFullRow.textContent.trim();
                    if (sectionName !== currentSection) {
                        currentSection = sectionName;
                        const sectionHeader = document.createElement("div");
                        sectionHeader.className = "mobile-section-header";
                        sectionHeader.textContent = sectionName;
                        featuresSection.appendChild(sectionHeader);
                    }
                }

                const featureName = row.children[0].textContent.trim();
                const value = row.children[index + 1]?.innerHTML.trim() || "—";

                const featureDiv = document.createElement("div");
                featureDiv.className = "mobile-feature";
                featureDiv.innerHTML = `
                    <span class="feature-name">
                        ${featureName}
                        <i class="bi bi-info-circle feature-info-icon"></i>
                    </span>
                    <span class="feature-value">${value}</span>
                `;
                featuresSection.appendChild(featureDiv);
            });

            const header = card.querySelector(".mobile-plan-header");
            const toggle = card.querySelector(".mobile-toggle");
            const content = card.querySelector(".mobile-plan-content");

            header.addEventListener("click", () => {
                wrapper.querySelectorAll(".mobile-plan.open").forEach(openCard => {
                    if (openCard !== card) {
                        openCard.classList.remove("open");
                        openCard.querySelector(".mobile-plan-content").style.display = "none";
                        openCard.querySelector(".mobile-toggle").textContent = "+";
                    }
                });

                const isOpen = card.classList.contains("open");
                card.classList.toggle("open");
                content.style.display = isOpen ? "none" : "block";
                toggle.textContent = isOpen ? "+" : "−";
            });

            wrapper.appendChild(card);
        });

        return wrapper;
    }

    const annuallyWrapper = createMobileVersion("annually");
    const quarterlyWrapper = createMobileVersion("quarterly");
    quarterlyWrapper.classList.add("hidden");

    table.insertAdjacentElement("afterend", quarterlyWrapper);
    table.insertAdjacentElement("afterend", annuallyWrapper);

    // -------------------- تحديث الأسعار --------------------
    function updatePrices(type) {
        // Desktop
        Object.keys(priceElements).forEach(plan => {
            priceElements[plan].textContent = prices[type][plan];
            descElements[plan].textContent = descriptions[type][plan];
        });

        // Mobile - update prices and descriptions
        const currentMobile = document.getElementById(`mobile-${type}`);
        if (currentMobile) {
            const cards = currentMobile.querySelectorAll(".mobile-plan");
            cards.forEach(card => {
                const planType = card.dataset.planType;
                const priceSpan = card.querySelector(".mobile-price");
                const descParagraph = card.querySelector(".mobile-plan-desc");
                
                if (priceSpan) {
                    priceSpan.textContent = prices[type][planType];
                }
                
                if (descParagraph) {
                    descParagraph.textContent = descriptions[type][planType];
                }
            });
        }
    }

    function switchMobileVersion(type) {
        document.getElementById("mobile-annually").classList.toggle("hidden", type !== "annually");
        document.getElementById("mobile-quarterly").classList.toggle("hidden", type !== "quarterly");
    }

    // Default
    annually.checked = true;
    updatePrices("annually");
    switchMobileVersion("annually");

    annually.addEventListener("change", () => {
        if (annually.checked) {
            updatePrices("annually");
            switchMobileVersion("annually");
        }
    });

    quarterly.addEventListener("change", () => {
        if (quarterly.checked) {
            updatePrices("quarterly");
            switchMobileVersion("quarterly");
        }
    });

});
/////////////////////
const faqs = document.querySelectorAll(".faq-item");

faqs.forEach(faq => {
    const btn = faq.querySelector(".faq-question");

    btn.addEventListener("click", () => {
        faq.classList.toggle("active");
    });
});
