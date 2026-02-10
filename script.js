document.addEventListener("DOMContentLoaded", () => {
    const footerText = document.querySelector("footer p");
    const year = new Date().getFullYear();
    footerText.textContent = `© ${year} Pardeep Kumar`;
});
