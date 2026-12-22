// ===== AUTO-LOAD ALL GALLERY PHOTOS =====
const totalGalleryPhotos = 41; // નવા ફોટા ઉમેરો તેમ આ આંકડો વધારતા રહેવું
const isSubPage = window.location.pathname.includes('/pages/');
const galleryPath = isSubPage ? '../assets/images/gallery/' : 'assets/images/gallery/';

function renderGallery(containerId, limit) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let html = '';
    const count = Math.min(limit, totalGalleryPhotos);
    for (let i = 1; i <= count; i++) {
        const src = `${galleryPath}jeshingbapa_${i}.jpeg`;
        html += `
            <div class="gallery-card" onclick="openLightbox('${src}', 'શ્રીમદ્ જેશીંગબાપા - તસવીર #${i}')">
                <img src="${src}" alt="શ્રીમદ્ જેશીંગબાપા ${i}" loading="lazy"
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
    const fullUrl = new URL(src, window.location.href).href;
    const shareText = encodeURIComponent(`${title} - શ્રીમદ્ જેશીંગબાપા (ગાંઠીયોલ) | ${fullUrl}`);

    const lbImg = document.getElementById('lbImg');
    if (!lbImg) return;

    lbImg.src = src;
    document.getElementById('lbTitle').textContent = title;
    document.getElementById('lbDownload').href = src;
    document.getElementById('lbWhatsApp').href = `https://api.whatsapp.com/send?text=${shareText}`;
    document.getElementById('lbFacebook').href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullUrl)}`;
    document.getElementById('hdLightbox').classList.add('active');
}

function closeLightbox() {
    const lb = document.getElementById('hdLightbox');
    if (lb) lb.classList.remove('active');
}

function shareInstagram() {
    const imgUrl = document.getElementById('lbImg').src;
    navigator.clipboard.writeText(imgUrl).then(() => {
        alert('ફોટાની લિંક કોપી થઈ ગઈ છે! હવે Instagram ખોલીને શેર કરો.');
    });
}

// Auto-run on page load
document.addEventListener('DOMContentLoaded', () => {
    renderGallery('homeGalleryGrid', 12);          // હોમ પેજ પર ૧૨ ફોટા
    renderGallery('fullGalleryGrid', totalGalleryPhotos); // ગેલેરી પેજ પર બધા ફોટા
});
