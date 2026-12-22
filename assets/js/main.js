// Mobile Menu Toggle
function toggleMenu() {
    const nav = document.getElementById('navLinks');
    if (nav) nav.classList.toggle('active');
}

// Gujarati / English Toggle
let currentLang = 'gu';
function toggleLanguage() {
    currentLang = currentLang === 'gu' ? 'en' : 'gu';
    const btn = document.getElementById('langToggle');
    if (btn) btn.innerText = currentLang === 'gu' ? 'English' : 'ગુજરાતી';

    document.querySelectorAll('[data-gu]').forEach(el => {
        el.innerText = el.getAttribute(`data-${currentLang}`);
    });
}
