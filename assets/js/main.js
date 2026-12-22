// Mobile Menu Toggle
function toggleMenu() {
    const nav = document.getElementById('navLinks');
    if (nav) nav.classList.toggle('active');
}

// XSS Sanitizer Helper (High Security)
function sanitizeText(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// Disable right-click on gallery images optionally (basic image protection)
document.addEventListener('contextmenu', function (e) {
    if (e.target.tagName === 'IMG' && e.target.closest('.gallery-card')) {
        // Users can still use the official HD Download button
        e.preventDefault();
    }
});
