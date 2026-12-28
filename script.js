
const translations = {
    en: {
        home: "Home",
        about: "About Us",
        products: "Products",
        experience: "Experience",
        contact: "Contact Us",
        heroTitle: "Drive With Confidence",
        heroDescription: "Quality products you can trust.",
        learnMore: "Learn More"
    },

    fr: {
        home: "Accueil",
        about: "À propos",
        products: "Produits",
        experience: "Expérience",
        contact: "Contactez-nous",
        heroTitle: "Roulez en toute confiance",
        heroDescription: "Des produits de qualité sur lesquels vous pouvez compter.",
        learnMore: "En savoir plus"
    },

    ar: {
        home: "الرئيسية",
        about: "من نحن",
        products: "منتجاتنا",
        experience: "خبرتنا",
        contact: "اتصل بنا",
        heroTitle: "قد بثقة",
        heroDescription: "منتجات عالية الجودة يمكنك الوثوق بها.",
        learnMore: "اكتشف المزيد"
    }
};

const languageNames = {
    en: "EN",
    fr: "FR",
    ar: "AR"
};

function changeLanguage(lang) {
    const selected = translations[lang];

    if (!selected) return;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (selected[key] !== undefined) {
            element.textContent = selected[key];
        }
    });

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    localStorage.setItem("tfd-language", lang);

    document.getElementById("current-language").textContent =
        languageNames[lang];

    closeLanguages();
}

function toggleLanguages() {
    document.getElementById("language-menu").classList.toggle("show");
}

function closeLanguages() {
    document.getElementById("language-menu").classList.remove("show");
}

document.addEventListener("click", function(event) {
    if (!event.target.closest(".language-dropdown")) {
        closeLanguages();
    }
});

// Restore saved language
const savedLanguage = localStorage.getItem("tfd-language") || "en";
changeLanguage(savedLanguage);

const aboutImages = [
    "images/UNIT4.jpeg",
    "images/UNIT1.jpeg",
    "images/UNIT2.jpeg"
];

let currentAboutImage = 0;

function changeAboutImage(direction) {
    currentAboutImage =
        (currentAboutImage + direction + aboutImages.length)
        % aboutImages.length;

    document.getElementById("about-slider-image").src =
        aboutImages[currentAboutImage];
}
