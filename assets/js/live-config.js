// ===== અહીંથી દરરોજ LIVE કથાની લિંક બદલો (ફક્ત Admin માટે) =====
const LIVE_KATHA_CONFIG = {
    isLive: true, // કથા પૂરી થઈ જાય ત્યારે false કરી દેવું હોય તો કરી શકાય
    videoId: "zj-b2himYmw", // દરરોજ YouTube લિંકનો છેલ્લો કોડ અહીં બદલવો
    title: "શ્રીમદ્ ભાગવત કથા • દશાબ્દી મહોત્સવ, ગાંઠીયોલ",
    subtitle: "વક્તા: સંત શ્રી સોહમપુરી મહારાજ • શ્રીમદ્ જેશીંગબાપા મંદિર, ગાંઠીયોલ",
    badgeText: "LIVE કથા ચાલુ છે" // દા.ત. Day 2 હોય તો "LIVE • દિવસ ૨" લખી શકો
};

document.addEventListener("DOMContentLoaded", () => {
    const iframe = document.getElementById("liveKathaIframe");
    const ytBtn = document.getElementById("openYoutubeBtn");
    const titleEl = document.getElementById("liveKathaTitle");
    const subEl = document.getElementById("liveKathaSubtitle");
    const badgeEl = document.getElementById("liveKathaBadge");
    const sectionEl = document.getElementById("liveKatha");

    if (!sectionEl) return;

    if (!LIVE_KATHA_CONFIG.isLive) {
        sectionEl.style.display = "none";
        return;
    }

    if (iframe) iframe.src = `https://www.youtube.com/embed/${LIVE_KATHA_CONFIG.videoId}?autoplay=0&rel=0`;
    if (ytBtn) ytBtn.href = `https://www.youtube.com/live/${LIVE_KATHA_CONFIG.videoId}`;
    if (titleEl) titleEl.textContent = LIVE_KATHA_CONFIG.title;
    if (subEl) subEl.textContent = LIVE_KATHA_CONFIG.subtitle;
    if (badgeEl) badgeEl.innerHTML = `<span class="live-dot"></span> ${LIVE_KATHA_CONFIG.badgeText}`;
});
