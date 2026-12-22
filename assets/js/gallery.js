// ===== AUTO-LOAD ALL JESHINGBAPA GALLERY PHOTOS =====
const totalGalleryPhotos = 41; // જેમ નવા ફોટા ઉમેરો તેમ આ નંબર વધારી દેવો (જેમ કે 60, 100, 200)
const basePath = window.location.pathname.includes('/pages/') ? '../assets/images/gallery/' : 'assets/images/gallery/';

function renderGallery(containerId, limit = totalGalleryPhotos) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let html = '';
    const count = Math.min(limit, totalGalleryPhotos);
    for (let i = 1; i <= count; i++) {
        // 38 અને 40 નંબર તમારા ફોલ્ડરમાં નથી તો onerror આપમેળે તે કાર્ડ છુપાવી દેશે
        const imgSrc = `${basePath}jeshingbapa_${i}.jpeg`;
        html += `
            <div class="gallery-card" onclick="openLightbox('${imgSrc}', 'શ્રીમદ્ જેશીંગબાપા - તસવીર #${i}')">
                <img src="${imgSrc}" alt="શ્રીમદ્ જેશીંગબાપા ${i}" loading="lazy"
                     onerror="this.parentElement.style.display='none';">
                <div class="gallery-overlay">
                    <span><i class="fas fa-expand"></i> HD જુઓ</span>
                    <span>#${i}</span>
                </div>
            </div>
        `;
    }
    container.innerHTML = html;
}

// ===== HD LIGHTBOX FUNCTIONS =====
function openLightbox(src, title) {
    let lb = document.getElementById('hdLightbox');
    if (!lb) {
        lb = document.createElement('div');
        lb.id = 'hdLightbox';
        lb.className = 'lightbox';
        lb.innerHTML = `
            <button class="lb-close" onclick="closeLightbox()" aria-label="Close">&times;</button>
            <img id="lbImg" src="" alt="HD Photo">
            <p id="lbTitle" style="color:white; margin-top:10px; font-weight:700;"></p>
            <div class="lightbox-actions">
                <a id="lbDownload" class="lb-btn lb-download" download><i class="fas fa-download"></i> HD Download</a>
                <a id="lbWhatsApp" class="lb-btn lb-wa" target="_blank"><i class="fab fa-whatsapp"></i> WhatsApp</a>
                <a id="lbFacebook" class="lb-btn lb-fb" target="_blank"><i class="fab fa-facebook-f"></i> Facebook</a>
                <button class="lb-btn lb-ig" onclick="shareInstagram()"><i class="fab fa-instagram"></i> Instagram</button>
            </div>
        `;
        document.body.appendChild(lb);
    }

    const fullUrl = new URL(src, window.location.href).href;
    const shareText = encodeURIComponent(`${title} - શ્રીમદ્ જેશીંગબાપા (ગાંઠીયોલ) | ${fullUrl}`);

    document.getElementById('lbImg').src = src;
    document.getElementById('lbTitle').textContent = title;
    document.getElementById('lbDownload').href = src;
    document.getElementById('lbWhatsApp').href = `https://api.whatsapp.com/send?text=${shareText}`;
    document.getElementById('lbFacebook').href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullUrl)}`;
    lb.classList.add('active');
}

function closeLightbox() {
    const lb = document.getElementById('hdLightbox');
    if (lb) lb.classList.remove('active');
}

function shareInstagram() {
    const imgUrl = document.getElementById('lbImg').src;
    navigator.clipboard.writeText(imgUrl).then(() => {
        alert('ફોટાની લિંક કોપી થઈ ગઈ છે! હવે Instagram ખોલીને સ્ટોરી કે પોસ્ટમાં શેર કરો.');
    });
}

// Auto-run if gallery container exists
document.addEventListener('DOMContentLoaded', () => {
    renderGallery('fullGalleryGrid', totalGalleryPhotos);
    renderGallery('homeGalleryGrid', 12); // હોમ પેજ પર પહેલા ૧૨ ફોટા ઝડપી લોડિંગ માટે
});
