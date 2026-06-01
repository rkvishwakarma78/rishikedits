document.addEventListener("DOMContentLoaded", () => {

    highlightActiveNav();
    handleLoginForm();
    handleContactForm();
    enhanceServicesTable();
    enhancePortfolio();

});

/* ================= NAV ACTIVE LINK ================= */
function highlightActiveNav() {
    const links = document.querySelectorAll("nav a");
    if (!links.length) return;

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    links.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active-link");
        }
    });
}

/* ================= LOGIN PAGE ================= */
function handleLoginForm() {
    const loginPage = window.location.pathname.includes("login");
    if (!loginPage) return;

    const form = document.querySelector("form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const username = form.querySelector("input[type='text']")?.value.trim();
        const password = form.querySelector("input[type='password']")?.value.trim();

        if (!username || !password) {
            alert("Please enter both username and password.");
            return;
        }

        alert("Login successful (demo purpose only).");
        form.reset();
    });
}

/* ================= CONTACT PAGE ================= */
function handleContactForm() {
    const contactPage = window.location.pathname.includes("contact");
    if (!contactPage) return;

    const form = document.querySelector("form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        alert("Thank you for contacting! I will reach out to you soon.");
        form.reset();
    });
}

/* ================= SERVICES PAGE ================= */
function enhanceServicesTable() {
    const servicesPage = window.location.pathname.includes("services");
    if (!servicesPage) return;

    const rows = document.querySelectorAll("table tr");
    if (!rows.length) return;

    rows.forEach((row, index) => {
        if (index === 0) return; // skip header

        row.addEventListener("mouseenter", () => {
            row.style.backgroundColor = "#fff3e0";
        });

        row.addEventListener("mouseleave", () => {
            row.style.backgroundColor = "";
        });
    });
}

/* ================= PORTFOLIO PAGE ================= */
function enhancePortfolio() {
    const portfolioPage = window.location.pathname.includes("portfolio");
    if (!portfolioPage) return;

    const articles = document.querySelectorAll("article");
    if (!articles.length) return;

    articles.forEach(article => {
        article.addEventListener("click", () => {
            articles.forEach(a => a.classList.remove("active-project"));
            article.classList.add("active-project");
        });
    });
}
