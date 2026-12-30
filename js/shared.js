/**
 * Helper & Utilitas Bersama HiPort HIMATRONIKA-AI
 */

function createEquipmentIllustration(type) {
    const templates = {
        ht: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" width="400" height="250">
            <defs><linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF4EF"/><stop offset="100%" stop-color="#FFE0D1"/></linearGradient></defs>
            <rect width="400" height="250" fill="url(#bg1)"/>
            <circle cx="200" cy="125" r="95" fill="#FFFFFF" opacity="0.75"/>
            <rect x="172" y="25" width="10" height="55" rx="4" fill="#1E1E1E"/>
            <circle cx="177" cy="25" r="5" fill="#F45D22"/>
            <rect x="160" y="72" width="80" height="145" rx="14" fill="#1E1E1E"/>
            <rect x="168" y="82" width="64" height="125" rx="9" fill="#2D2D2D"/>
            <rect x="176" y="92" width="48" height="28" rx="4" fill="#FF8C42"/>
            <text x="200" y="110" font-family="monospace" font-size="11" font-weight="bold" fill="#1E1E1E" text-anchor="middle">CH-01 462.5</text>
            <rect x="180" y="128" width="40" height="16" rx="3" fill="#141414"/>
            <g fill="#A3A3A3">
                <rect x="178" y="152" width="12" height="8" rx="2"/><rect x="194" y="152" width="12" height="8" rx="2"/><rect x="210" y="152" width="12" height="8" rx="2"/>
                <rect x="178" y="165" width="12" height="8" rx="2"/><rect x="194" y="165" width="12" height="8" rx="2"/><rect x="210" y="165" width="12" height="8" rx="2"/>
                <rect x="178" y="178" width="12" height="8" rx="2"/><rect x="194" y="178" width="12" height="8" rx="2"/><rect x="210" y="178" width="12" height="8" rx="2"/>
            </g>
            <path d="M255 85 Q275 105 255 125" stroke="#F45D22" stroke-width="4" fill="none" stroke-linecap="round"/>
            <path d="M268 72 Q296 105 268 138" stroke="#FF8C42" stroke-width="4" fill="none" stroke-linecap="round"/>
        </svg>`,
        projector: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" width="400" height="250">
            <defs><linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF7ED"/><stop offset="100%" stop-color="#FED7AA"/></linearGradient></defs>
            <rect width="400" height="250" fill="url(#bg2)"/>
            <circle cx="200" cy="125" r="95" fill="#FFFFFF" opacity="0.8"/>
            <polygon points="245,115 365,65 365,185 245,135" fill="#F45D22" opacity="0.2"/>
            <rect x="95" y="95" width="175" height="65" rx="12" fill="#FFFFFF" stroke="#1E1E1E" stroke-width="3"/>
            <rect x="95" y="138" width="175" height="22" rx="8" fill="#F3F4F6"/>
            <g fill="#6B7280">
                <rect x="112" y="110" width="6" height="22" rx="2"/><rect x="123" y="110" width="6" height="22" rx="2"/><rect x="134" y="110" width="6" height="22" rx="2"/>
            </g>
            <circle cx="225" cy="125" r="24" fill="#1E1E1E"/>
            <circle cx="225" cy="125" r="15" fill="#F45D22"/>
            <circle cx="220" cy="120" r="5" fill="#FFE0D1"/>
        </svg>`,
        speaker: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" width="400" height="250">
            <defs><linearGradient id="bg3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF4EF"/><stop offset="100%" stop-color="#FDBA74"/></linearGradient></defs>
            <rect width="400" height="250" fill="url(#bg3)"/>
            <circle cx="200" cy="125" r="95" fill="#FFFFFF" opacity="0.75"/>
            <rect x="125" y="52" width="105" height="150" rx="14" fill="#1E1E1E"/>
            <rect x="155" y="38" width="45" height="16" rx="6" fill="none" stroke="#1E1E1E" stroke-width="5"/>
            <circle cx="177" cy="92" r="16" fill="#2D2D2D" stroke="#F45D22" stroke-width="3"/>
            <circle cx="177" cy="152" r="32" fill="#141414" stroke="#F45D22" stroke-width="4"/>
            <circle cx="177" cy="152" r="12" fill="#FF8C42"/>
            <rect x="255" y="110" width="14" height="85" rx="6" fill="#1E1E1E"/>
            <circle cx="262" cy="102" r="13" fill="#F45D22"/>
        </svg>`,
        camera: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" width="400" height="250">
            <defs><linearGradient id="bg4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF7ED"/><stop offset="100%" stop-color="#FFEDD5"/></linearGradient></defs>
            <rect width="400" height="250" fill="url(#bg4)"/>
            <circle cx="200" cy="125" r="95" fill="#FFFFFF" opacity="0.8"/>
            <path d="M165 78 L180 58 L220 58 L235 78 Z" fill="#1E1E1E"/>
            <rect x="130" y="68" width="22" height="10" rx="3" fill="#F45D22"/>
            <rect x="115" y="76" width="170" height="110" rx="14" fill="#1E1E1E"/>
            <circle cx="212" cy="132" r="42" fill="#2D2D2D" stroke="#FF8C42" stroke-width="4"/>
            <circle cx="212" cy="132" r="28" fill="#141414"/>
            <circle cx="212" cy="132" r="16" fill="#F45D22" opacity="0.85"/>
            <circle cx="204" cy="124" r="5" fill="#FFFFFF" opacity="0.8"/>
        </svg>`,
        cable: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" width="400" height="250">
            <defs><linearGradient id="bg5" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF4EF"/><stop offset="100%" stop-color="#FED7AA"/></linearGradient></defs>
            <rect width="400" height="250" fill="url(#bg5)"/>
            <circle cx="200" cy="125" r="95" fill="#FFFFFF" opacity="0.8"/>
            <rect x="145" y="175" width="110" height="16" rx="6" fill="#1E1E1E"/>
            <circle cx="200" cy="118" r="58" fill="#F45D22" stroke="#1E1E1E" stroke-width="6"/>
            <circle cx="200" cy="118" r="32" fill="#FFFFFF"/>
            <circle cx="190" cy="108" r="5" fill="#1E1E1E"/>
            <circle cx="210" cy="108" r="5" fill="#1E1E1E"/>
            <circle cx="190" cy="128" r="5" fill="#1E1E1E"/>
            <circle cx="210" cy="128" r="5" fill="#1E1E1E"/>
        </svg>`
    };
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(templates[type] || templates.ht);
}

function getRelativeDate(offsetDays) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().split('T')[0];
}

function formatRupiah(num) {
    return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

function formatDateIndo(dateStr) {
    if (!dateStr) return '-';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const [y, m, d] = dateStr.split('-');
    return `${parseInt(d, 10)} ${months[parseInt(m, 10) - 1]} ${y}`;
}

function calculateDurationDays(startStr, endStr) {
    if (!startStr || !endStr) return 1;
    const start = new Date(startStr + 'T00:00:00');
    const end = new Date(endStr + 'T00:00:00');
    const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return diff < 1 ? 1 : diff;
}

function calculateOverdueDetails(req) {
    if (req.status !== 'Sedang Dipinjam' && req.status !== 'Menunggu Verifikasi Pengembalian') {
        return { isOverdue: false, overdueDays: 0, totalFine: 0 };
    }
    const todayStr = getRelativeDate(0);
    const today = new Date(todayStr + 'T00:00:00');
    const end = new Date(req.endDate + 'T00:00:00');
    const overdueDays = Math.floor((today - end) / (1000 * 60 * 60 * 24));
    if (overdueDays > 0) {
        return {
            isOverdue: true,
            overdueDays,
            totalFine: overdueDays * (req.finePerDay || 0)
        };
    }
    return { isOverdue: false, overdueDays: 0, totalFine: 0 };
}

function compressImageToJpeg(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = function (e) {
            const img = new Image();
            img.onload = function () {
                const MAX_WIDTH = 800;
                let width = img.width;
                let height = img.height;

                if (width > MAX_WIDTH) {
                    height = Math.round((height * MAX_WIDTH) / width);
                    width = MAX_WIDTH;
                }

                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#FFFFFF';
                ctx.fillRect(0, 0, width, height);
                ctx.drawImage(img, 0, 0, width, height);

                resolve(canvas.toDataURL('image/jpeg', 0.75));
            };
            img.onerror = reject;
            img.src = e.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function getDriveFileId(url) {
    if (!url || typeof url !== 'string') return '';
    const match1 = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (match1) return match1[1];
    const match2 = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (match2) return match2[1];
    return '';
}

function resolveImageDisplayUrl(url) {
    if (!url) return '';
    const fileId = getDriveFileId(url);
    if (fileId) {
        return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1200`;
    }
    return url;
}

function resolvePdfEmbedUrl(url) {
    if (!url) return '';
    const fileId = getDriveFileId(url);
    if (fileId) {
        return `https://drive.google.com/file/d/${fileId}/preview`;
    }
    return url;
}

function copyTextToClipboard(text, message) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(message)).catch(() => {
            fallbackCopy(text, message);
        });
        return;
    }
    fallbackCopy(text, message);
}

function fallbackCopy(text, message) {
    const el = document.createElement('input');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast(message);
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    const style = type === 'success'
        ? 'bg-[#1E1E1E] text-white border-gray-800'
        : type === 'warning'
            ? 'bg-amber-600 text-white border-amber-700'
            : 'bg-rose-600 text-white border-rose-700';

    const icon = type === 'success' ? 'check-circle-2' : type === 'warning' ? 'alert-triangle' : 'x-circle';
    toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl shadow-lg border text-xs sm:text-sm font-semibold transform transition-all duration-300 translate-y-2 opacity-0 ${style}`;
    toast.innerHTML = `<i data-lucide="${icon}" class="w-4 h-4 shrink-0 text-[#FF8C42]"></i><span class="flex-1">${message}</span>`;

    container.appendChild(toast);
    lucide.createIcons({ root: toast });
    requestAnimationFrame(() => toast.classList.remove('translate-y-2', 'opacity-0'));

    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

function renderDocViewerContent(req, type) {
    const titleEl = document.getElementById('viewer-title');
    const bodyEl = document.getElementById('viewer-body');
    const driveLinkEl = document.getElementById('viewer-drive-link');

    let rawUrl = '';
    let isPdf = false;

    if (type === 'surat') {
        titleEl.textContent = `Surat Permohonan — ${req.organization} (${req.suratName || 'Dokumen'})`;
        rawUrl = req.suratUrl || req.suratData || '';
        isPdf = req.suratType === 'application/pdf' || rawUrl.startsWith('data:application/pdf');
    } else if (type === 'payment') {
        titleEl.textContent = `Bukti Pembayaran DANA — ${req.bookingCode} (${formatRupiah(req.totalCost)})`;
        rawUrl = req.paymentProofUrl || req.paymentProofData || '';
    } else if (type === 'before') {
        titleEl.textContent = `Foto Kondisi Awal (Before) — ${req.bookingCode}`;
        rawUrl = req.beforePhotoUrl || req.beforePhoto || '';
    } else if (type === 'after') {
        titleEl.textContent = `Foto Kondisi Akhir (After) — ${req.bookingCode}`;
        rawUrl = req.afterPhotoUrl || req.afterPhoto || '';
    } else if (type === 'fine') {
        titleEl.textContent = `Bukti Transfer Denda DANA — ${req.bookingCode}`;
        rawUrl = req.fineProofUrl || req.fineProofData || '';
    }

    if (driveLinkEl) {
        if (rawUrl && /^https?:\/\//i.test(rawUrl)) {
            driveLinkEl.href = rawUrl;
            driveLinkEl.classList.remove('hidden');
        } else {
            driveLinkEl.classList.add('hidden');
        }
    }

    if (!rawUrl) {
        bodyEl.innerHTML = `<p class="text-xs text-gray-500">Lampiran tidak tersedia.</p>`;
    } else if (isPdf) {
        const embedUrl = resolvePdfEmbedUrl(rawUrl);
        bodyEl.innerHTML = `<iframe src="${embedUrl}" class="w-full h-[60vh] rounded-xl border border-gray-300 bg-white"></iframe>`;
    } else {
        const imgUrl = resolveImageDisplayUrl(rawUrl);
        bodyEl.innerHTML = `<img src="${imgUrl}" alt="Preview Lampiran" class="max-h-[65vh] w-auto rounded-xl shadow-md border border-gray-200">`;
    }

    document.getElementById('modal-doc-viewer').classList.remove('hidden');
    lucide.createIcons({ root: document.getElementById('modal-doc-viewer') });
}

function closeDocViewer() {
    document.getElementById('modal-doc-viewer').classList.add('hidden');
}

function resolveItemImage(item) {
    if (item && item.image) {
        return resolveImageDisplayUrl(item.image);
    }
    const idMap = {
        'INV-001': 'ht',
        'INV-002': 'projector',
        'INV-003': 'speaker',
        'INV-004': 'camera',
        'INV-005': 'cable'
    };
    return createEquipmentIllustration((item && idMap[item.id]) || 'ht');
}

function applyBrandLogo() {
    const img = document.getElementById('brand-logo-img');
    const fallback = document.getElementById('brand-logo-fallback');
    if (!img) return;

    const rawUrl = (window.HIPORT_CONFIG && window.HIPORT_CONFIG.LOGO_URL) || 'assets/logo-hima.png';
    img.onerror = function () {
        img.classList.add('hidden');
        if (fallback) fallback.classList.remove('hidden');
    };
    img.onload = function () {
        img.classList.remove('hidden');
        if (fallback) fallback.classList.add('hidden');
    };
    img.src = resolveImageDisplayUrl(rawUrl);
}

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
