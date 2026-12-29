const STORAGE_KEYS = {
    ITEMS: 'hiport_himatronika_items_v1',
    REQUESTS: 'hiport_himatronika_requests_v1',
    DANA: 'hiport_himatronika_dana_v1',
    ADMIN_SESSION: 'hiport_himatronika_admin_v1'
};

const ADMIN_AUTH = {
    username: 'admin',
    password: 'hima2026'
};

// Ilustrasi SVG bertema oranye-hangat & gelap (HiPort Himatronika-AI)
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

function createConditionSvg(badgeText, badgeHex, titleText, descText) {
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
            <rect width="400" height="300" fill="#FFF7ED"/>
            <rect x="16" y="16" width="368" height="268" rx="14" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
            <rect x="32" y="32" width="175" height="28" rx="14" fill="${badgeHex}"/>
            <text x="119" y="50" font-family="sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle">${badgeText}</text>
            <rect x="85" y="88" width="60" height="110" rx="10" fill="#1E1E1E"/>
            <rect x="93" y="100" width="44" height="22" rx="4" fill="#FF8C42"/>
            <rect x="165" y="88" width="60" height="110" rx="10" fill="#1E1E1E"/>
            <rect x="173" y="100" width="44" height="22" rx="4" fill="#FF8C42"/>
            <rect x="245" y="140" width="85" height="58" rx="8" fill="#4B5563"/>
            <text x="200" y="234" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1E1E1E" text-anchor="middle">${titleText}</text>
            <text x="200" y="254" font-family="sans-serif" font-size="11" fill="#6B7280" text-anchor="middle">${descText}</text>
        </svg>
    `);
}

const SAMPLE_SURAT_SVG = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 460" width="400" height="460">
        <rect width="400" height="460" fill="#FFFFFF"/>
        <rect x="20" y="20" width="360" height="420" fill="none" stroke="#E5E7EB" stroke-width="2"/>
        <rect x="38" y="38" width="324" height="42" fill="#FFF4EF"/>
        <text x="200" y="64" font-family="sans-serif" font-size="13" font-weight="bold" fill="#F45D22" text-anchor="middle">SURAT PERMOHONAN PEMINJAMAN</text>
        <line x1="38" y1="90" x2="362" y2="90" stroke="#F45D22" stroke-width="2"/>
        <text x="45" y="122" font-family="sans-serif" font-size="11" fill="#1E1E1E">Kepada Yth. Divisi Logistik HIMATRONIKA-AI</text>
        <text x="45" y="155" font-family="sans-serif" font-size="11" fill="#4B5569">Dengan hormat, kami mengajukan permohonan</text>
        <text x="45" y="175" font-family="sans-serif" font-size="11" fill="#4B5569">peminjaman inventaris untuk kelancaran kegiatan</text>
        <text x="45" y="195" font-family="sans-serif" font-size="11" fill="#4B5569">organisasi / kepanitiaan kami.</text>
        <rect x="215" y="310" width="135" height="75" rx="8" fill="#FFF4EF" stroke="#F45D22" stroke-dasharray="4"/>
        <text x="282" y="345" font-family="sans-serif" font-size="10" font-weight="bold" fill="#F45D22" text-anchor="middle">TTD &amp; STEMPEL RESMI</text>
        <text x="282" y="365" font-family="sans-serif" font-size="10" fill="#1E1E1E" text-anchor="middle">Ketua UKM / Panitia</text>
    </svg>
`);

const SAMPLE_DANA_SVG = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 400" width="360" height="400">
        <rect width="360" height="400" fill="#0284C7"/>
        <rect x="24" y="26" width="312" height="348" rx="18" fill="#FFFFFF"/>
        <circle cx="180" cy="76" r="22" fill="#10B981"/>
        <path d="M170 76 L177 83 L192 68" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round"/>
        <text x="180" y="120" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E1E1E" text-anchor="middle">Transfer DANA Berhasil</text>
        <text x="180" y="150" font-family="sans-serif" font-size="18" font-weight="bold" fill="#0284C7" text-anchor="middle">LUNAS KE AKUN DANA</text>
        <line x1="45" y1="172" x2="315" y2="172" stroke="#E5E7EB" stroke-width="1.5"/>
        <text x="48" y="202" font-family="sans-serif" font-size="11" fill="#6B7280">Penerima</text>
        <text x="312" y="202" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1E1E1E" text-anchor="end">Bendahara Himatronika-AI</text>
        <text x="48" y="230" font-family="sans-serif" font-size="11" fill="#6B7280">Nomor DANA</text>
        <text x="312" y="230" font-family="monospace" font-size="11" font-weight="bold" fill="#1E1E1E" text-anchor="end">0812-3456-7890</text>
        <rect x="48" y="275" width="264" height="36" rx="8" fill="#F0F9FF"/>
        <text x="180" y="297" font-family="monospace" font-size="11" font-weight="bold" fill="#0369A1" text-anchor="middle">REF: DANA-HIPORT-2026</text>
    </svg>
`);

function getRelativeDate(offsetDays) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().split('T')[0];
}

const INITIAL_DANA = {
    number: '0812-3456-7890',
    name: 'Bendahara Logistik Himatronika-AI'
};

// 5 Data Awal Inventaris sesuai spesifikasi
const INITIAL_ITEMS = [
    {
        id: 'INV-001',
        name: 'Handy Talky (HT) Baofeng UV-5R',
        description: 'Unit HT UHF/VHF, baterai lithium, antena standar, charger dock, dan clip sabuk.',
        totalStock: 8,
        availableStock: 5,
        pricePerDay: 15000,
        finePerDay: 10000,
        estimatedAvailableDate: '',
        image: createEquipmentIllustration('ht')
    },
    {
        id: 'INV-002',
        name: 'Proyektor Epson EB-X500',
        description: '3600 Lumens XGA, kabel HDMI 5 meter, kabel power, remote, dan tas proyektor.',
        totalStock: 2,
        availableStock: 1,
        pricePerDay: 0,
        finePerDay: 25000,
        estimatedAvailableDate: '',
        image: createEquipmentIllustration('projector')
    },
    {
        id: 'INV-003',
        name: 'Sound System Portable + 2 Mic Wireless',
        description: 'Speaker aktif portable 12 inch, 2 microphone wireless UHF, kabel daya, dan stand.',
        totalStock: 2,
        availableStock: 0,
        pricePerDay: 25000,
        finePerDay: 20000,
        estimatedAvailableDate: '2 Januari 2027',
        image: createEquipmentIllustration('speaker')
    },
    {
        id: 'INV-004',
        name: 'Kamera Mirrorless Sony A6400 Kit',
        description: 'Body Sony A6400 + lensa kit 16-50mm, 2 baterai, charger, SD Card 64GB, dan tas kamera.',
        totalStock: 1,
        availableStock: 1,
        pricePerDay: 35000,
        finePerDay: 30000,
        estimatedAvailableDate: '',
        image: createEquipmentIllustration('camera')
    },
    {
        id: 'INV-005',
        name: 'Kabel Roll 25 Meter & Terminal Stopkontak',
        description: 'Kabel roll panjang 25 meter tembaga murni + terminal 4 lubang berstandar SNI.',
        totalStock: 6,
        availableStock: 6,
        pricePerDay: 0,
        finePerDay: 5000,
        estimatedAvailableDate: '',
        image: createEquipmentIllustration('cable')
    }
];

// Transaksi internal simulasi untuk Dashboard Admin (kode acak HIMA-XXXXX)
const INITIAL_REQUESTS = [
    {
        bookingCode: 'HIMA-7R29X',
        itemId: 'INV-001',
        itemName: 'Handy Talky (HT) Baofeng UV-5R',
        itemImage: createEquipmentIllustration('ht'),
        borrowerName: 'Nadia Safitri',
        whatsapp: '081298765432',
        organization: 'UKM Robotika Kampus',
        quantity: 2,
        startDate: getRelativeDate(1),
        endDate: getRelativeDate(3),
        durationDays: 2,
        pricePerDay: 15000,
        finePerDay: 10000,
        totalCost: 60000,
        suratName: 'Surat_Permohonan_UKM_Robotika.png',
        suratType: 'image/svg+xml',
        suratData: SAMPLE_SURAT_SVG,
        paymentProofData: SAMPLE_DANA_SVG,
        beforePhoto: null,
        beforeNote: '',
        afterPhoto: null,
        afterNote: '',
        fineProofData: null,
        fineAmountPaid: 0,
        status: 'Menunggu Persetujuan',
        adminNote: '',
        createdAt: 'Hari ini, 10:20'
    },
    {
        bookingCode: 'HIMA-4M82K',
        itemId: 'INV-003',
        itemName: 'Sound System Portable + 2 Mic Wireless',
        itemImage: createEquipmentIllustration('speaker'),
        borrowerName: 'Dimas Arya',
        whatsapp: '085712349876',
        organization: 'BEM Fakultas Teknik',
        quantity: 2,
        startDate: getRelativeDate(-2),
        endDate: '2027-01-02',
        durationDays: 6,
        pricePerDay: 25000,
        finePerDay: 20000,
        totalCost: 300000,
        suratName: 'Surat_Permohonan_BEM_FT.png',
        suratType: 'image/svg+xml',
        suratData: SAMPLE_SURAT_SVG,
        paymentProofData: SAMPLE_DANA_SVG,
        beforePhoto: createConditionSvg('FOTO BEFORE (SERAH TERIMA)', '#F45D22', 'Sound System + 2 Mic Wireless', 'Kondisi awal mulus, suara jernih'),
        beforeNote: 'Diserahkan lengkap 2 unit speaker aktif & 4 mic wireless.',
        afterPhoto: null,
        afterNote: '',
        fineProofData: null,
        fineAmountPaid: 0,
        status: 'Sedang Dipinjam',
        adminNote: 'Disetujui dan diserahkan kepada PJ BEM FT.',
        createdAt: '2 hari lalu'
    },
    {
        bookingCode: 'HIMA-9P51Q',
        itemId: 'INV-001',
        itemName: 'Handy Talky (HT) Baofeng UV-5R',
        itemImage: createEquipmentIllustration('ht'),
        borrowerName: 'Bagas Kurniawan',
        whatsapp: '082144556677',
        organization: 'Panitia Dies Natalis',
        quantity: 3,
        startDate: getRelativeDate(-3),
        endDate: getRelativeDate(0),
        durationDays: 3,
        pricePerDay: 15000,
        finePerDay: 10000,
        totalCost: 135000,
        suratName: 'Surat_Permohonan_DiesNatalis.png',
        suratType: 'image/svg+xml',
        suratData: SAMPLE_SURAT_SVG,
        paymentProofData: SAMPLE_DANA_SVG,
        beforePhoto: createConditionSvg('FOTO BEFORE (AWAL)', '#F45D22', '3 Unit HT Baofeng UV-5R', 'Lengkap dengan charger & antena'),
        beforeNote: 'Semua 3 unit HT berfungsi baik dan terisi penuh.',
        afterPhoto: createConditionSvg('FOTO AFTER (KEMBALI)', '#9333EA', '3 Unit HT Baofeng UV-5R', 'Lengkap tanpa cacat fisik'),
        afterNote: 'Dikembalikan lengkap 3 unit HT beserta charger dock.',
        fineProofData: null,
        fineAmountPaid: 0,
        status: 'Menunggu Verifikasi Pengembalian',
        adminNote: '',
        createdAt: '3 hari lalu'
    }
];

let items = [];
let requests = [];
let danaConfig = { ...INITIAL_DANA };
let isAdminLoggedIn = false;
let currentSection = 'katalog'; // 'katalog' | 'lacak' | 'admin'
let currentAdminTab = 'antrean';
let activeTrackedCode = '';

// Temporary file buffers
let tempAdminImageData = '';
let tempSuratFile = null;
let tempBuktiAwalFile = null;
let tempFotoBeforeData = null;
let tempFotoAfterData = null;
let tempFineProofData = null;

// ==========================================
// 1. LOCALSTORAGE & HTML5 CANVAS COMPRESSION
// ==========================================
function loadAppState() {
    const sItems = localStorage.getItem(STORAGE_KEYS.ITEMS);
    const sReqs = localStorage.getItem(STORAGE_KEYS.REQUESTS);
    const sDana = localStorage.getItem(STORAGE_KEYS.DANA);
    const sAdmin = localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION);

    if (sItems && sReqs && sDana) {
        items = JSON.parse(sItems);
        requests = JSON.parse(sReqs);
        danaConfig = JSON.parse(sDana);
    } else {
        items = JSON.parse(JSON.stringify(INITIAL_ITEMS));
        requests = JSON.parse(JSON.stringify(INITIAL_REQUESTS));
        danaConfig = { ...INITIAL_DANA };
        saveAppState();
    }

    isAdminLoggedIn = sAdmin === 'true';
}

function saveAppState() {
    try {
        localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));
        localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests));
        localStorage.setItem(STORAGE_KEYS.DANA, JSON.stringify(danaConfig));
        syncCountersAndDanaUI();
    } catch (err) {
        showToast('Penyimpanan browser penuh! Gunakan gambar lebih kecil atau reset data simulasi di Admin.', 'error');
    }
}

function compressImageToJpeg(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = new Image();
            img.onload = function() {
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

// ==========================================
// 2. HELPERS: RUPIAH, TANGGAL, KODE ACAK
// ==========================================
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

// Generator Kode Booking Acak Non-Berurutan: HIMA-XXXXX
function generateRandomBookingCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    do {
        let suffix = '';
        for (let i = 0; i < 5; i++) {
            suffix += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        code = `HIMA-${suffix}`;
    } while (requests.some(r => r.bookingCode === code));
    return code;
}

// Estimasi tanggal tersedia kembali secara anonim saat stok barang habis
function getAnonymousReturnEstimate(item) {
    const activeReqs = requests
        .filter(r => r.itemId === item.id && ['Disetujui - Siap Diambil', 'Sedang Dipinjam', 'Menunggu Verifikasi Pengembalian'].includes(r.status))
        .sort((a, b) => a.endDate.localeCompare(b.endDate));

    if (activeReqs.length > 0) {
        return formatDateIndo(activeReqs[0].endDate);
    }
    return item.estimatedAvailableDate || 'Segera setelah pengembalian';
}

function copyTextToClipboard(text, message) {
    const el = document.createElement('input');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast(message);
}

function copyDanaNumber() {
    copyTextToClipboard(danaConfig.number, `Nomor DANA ${danaConfig.number} berhasil disalin!`);
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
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

// ==========================================
// 3. NAVIGASI & PEMISAHAN AKSES ADMIN
// ==========================================
function syncCountersAndDanaUI() {
    document.getElementById('banner-dana-number').textContent = danaConfig.number;
    document.getElementById('banner-dana-name').textContent = `a.n. ${danaConfig.name}`;
    document.getElementById('modal-dana-number').textContent = danaConfig.number;
    document.getElementById('modal-dana-name').textContent = `a.n. ${danaConfig.name}`;
    document.getElementById('return-dana-number').textContent = danaConfig.number;
    document.getElementById('return-dana-name').textContent = `a.n. ${danaConfig.name}`;
    document.getElementById('setting-dana-number').value = danaConfig.number;
    document.getElementById('setting-dana-name').value = danaConfig.name;

    const availableUnits = items.reduce((sum, i) => sum + i.availableStock, 0);
    const pendingCount = requests.filter(r => r.status === 'Menunggu Persetujuan').length;
    const activeCount = requests.filter(r => ['Disetujui - Siap Diambil', 'Sedang Dipinjam'].includes(r.status)).length;
    const returnVerifCount = requests.filter(r => r.status === 'Menunggu Verifikasi Pengembalian').length;

    document.getElementById('stat-available-units').textContent = availableUnits;
    document.getElementById('stat-pending-count').textContent = pendingCount;
    document.getElementById('stat-active-count').textContent = activeCount;
    document.getElementById('stat-return-verif').textContent = returnVerifCount;

    document.getElementById('nav-admin-badge').textContent = pendingCount + returnVerifCount;
    document.getElementById('badge-tab-antrean').textContent = pendingCount;
    document.getElementById('badge-tab-aktif').textContent = returnVerifCount;
}

function updateNavbarUI() {
    const btnKatalog = document.getElementById('nav-btn-katalog');
    const btnLacak = document.getElementById('nav-btn-lacak');
    const btnAdmin = document.getElementById('nav-btn-admin');
    const adminModeBadge = document.getElementById('admin-mode-badge');
    const emblemLabel = document.getElementById('header-emblem-label');

    const activePill = 'rounded-full bg-[#F45D22] text-white font-semibold text-xs sm:text-sm px-5 py-2 shadow-xs transition-all';
    const inactivePill = 'rounded-full text-[#1E1E1E] hover:text-[#F45D22] hover:bg-[#FFF4EF] font-semibold text-xs sm:text-sm px-5 py-2 transition-all';

    if (isAdminLoggedIn) {
        btnAdmin.classList.remove('hidden');
        adminModeBadge.classList.remove('hidden');
        emblemLabel.textContent = 'Admin Aktif';
    } else {
        btnAdmin.classList.add('hidden');
        adminModeBadge.classList.add('hidden');
        emblemLabel.textContent = 'Pengurus';
        if (currentSection === 'admin') currentSection = 'katalog';
    }

    btnKatalog.className = currentSection === 'katalog' ? activePill : inactivePill;
    btnLacak.className = currentSection === 'lacak' ? activePill : inactivePill;
    if (isAdminLoggedIn) {
        btnAdmin.className = (currentSection === 'admin' ? activePill : inactivePill) + ' inline-flex items-center gap-1.5';
    }

    document.getElementById('section-katalog').classList.toggle('hidden', currentSection !== 'katalog');
    document.getElementById('section-lacak').classList.toggle('hidden', currentSection !== 'lacak');
    document.getElementById('section-admin').classList.toggle('hidden', currentSection !== 'admin');

    if (currentSection === 'katalog') renderKatalog();
    if (currentSection === 'lacak' && activeTrackedCode) renderTrackedBooking(activeTrackedCode);
    if (currentSection === 'admin') renderAdminDashboard();

    lucide.createIcons();
}

function navigateToPortal(tab) {
    currentSection = tab;
    updateNavbarUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigateToAdmin() {
    if (!isAdminLoggedIn) {
        openLoginAdminModal();
        return;
    }
    currentSection = 'admin';
    updateNavbarUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleHeaderEmblemClick() {
    if (isAdminLoggedIn) {
        navigateToAdmin();
    } else {
        openLoginAdminModal();
    }
}

function openLoginAdminModal() {
    document.getElementById('login-username').value = '';
    document.getElementById('login-password').value = '';
    document.getElementById('modal-login-admin').classList.remove('hidden');
    lucide.createIcons({ root: document.getElementById('modal-login-admin') });
}

function closeLoginAdminModal() {
    document.getElementById('modal-login-admin').classList.add('hidden');
}

function fillAdminLoginFields() {
    document.getElementById('login-username').value = ADMIN_AUTH.username;
    document.getElementById('login-password').value = ADMIN_AUTH.password;
}

function handleLoginAdmin(e) {
    e.preventDefault();
    const u = document.getElementById('login-username').value.trim();
    const p = document.getElementById('login-password').value;

    if (u === ADMIN_AUTH.username && p === ADMIN_AUTH.password) {
        isAdminLoggedIn = true;
        localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, 'true');
        closeLoginAdminModal();
        currentSection = 'admin';
        updateNavbarUI();
        showToast('Berhasil masuk ke Dashboard Pengurus HiPort!');
    } else {
        showToast('Username atau Password Pengurus salah!', 'error');
    }
}

function handleLogoutAdmin() {
    isAdminLoggedIn = false;
    localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
    currentSection = 'katalog';
    updateNavbarUI();
    showToast('Anda telah keluar dari Dashboard Pengurus.', 'warning');
}

// ==========================================
// 4. KATALOG BARANG TERPADU (TANPA KATEGORI)
// ==========================================
function renderKatalog() {
    const query = document.getElementById('search-barang').value.toLowerCase().trim();
    const onlyAvailable = document.getElementById('toggle-available-only').checked;
    const grid = document.getElementById('katalog-grid');
    const emptyBox = document.getElementById('katalog-empty');

    const filtered = items.filter(item => {
        const matchText = item.name.toLowerCase().includes(query) ||
            item.id.toLowerCase().includes(query) ||
            (item.description || '').toLowerCase().includes(query);
        const matchAvail = !onlyAvailable || item.availableStock > 0;
        return matchText && matchAvail;
    });

    if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyBox.classList.remove('hidden');
        lucide.createIcons({ root: emptyBox });
        return;
    }

    emptyBox.classList.add('hidden');
    grid.innerHTML = filtered.map(item => {
        const isAvailable = item.availableStock > 0;
        const estReturn = !isAvailable ? getAnonymousReturnEstimate(item) : '';

        const stockBadgeHtml = isAvailable
            ? `<span class="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-emerald-500 text-white shadow-xs">
                Tersedia ${item.availableStock} dari ${item.totalStock} unit
               </span>`
            : `<span class="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full bg-[#1E1E1E]/90 text-white shadow-xs">
                Stok Habis • Estimasi tersedia: ${estReturn}
               </span>`;

        const priceLabel = item.pricePerDay > 0
            ? `${formatRupiah(item.pricePerDay)} / hari`
            : 'Gratis (Rp 0 / hari)';

        return `
            <article class="bg-white border border-gray-200/90 hover:border-[#F45D22]/50 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group">
                <div>
                    <!-- Foto Barang dengan Fallback SVG Oranye -->
                    <div class="relative aspect-[16/10] w-full bg-[#FFF4EF] overflow-hidden border-b border-gray-100">
                        <img src="${item.image}" alt="${item.name}" onerror="this.src='${createEquipmentIllustration('ht')}'" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
                        <span class="absolute top-3 left-3 text-[11px] font-mono font-bold bg-white/95 text-[#1E1E1E] px-2.5 py-0.5 rounded-lg border border-gray-200 shadow-2xs">
                            ${item.id}
                        </span>
                        <div class="absolute bottom-3 left-3 right-3 flex flex-wrap">
                            ${stockBadgeHtml}
                        </div>
                    </div>

                    <!-- Detail Barang -->
                    <div class="p-5 space-y-3">
                        <div>
                            <span class="text-xs font-bold text-[#F45D22]">Logistik • Himatronika-AI</span>
                            <h3 class="text-base sm:text-lg font-extrabold text-[#1E1E1E] mt-0.5 leading-snug group-hover:text-[#F45D22] transition-colors">
                                ${item.name}
                            </h3>
                            <p class="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                                ${item.description || 'Inventaris resmi Himatronika-AI.'}
                            </p>
                        </div>

                        <div class="space-y-1.5 pt-1 text-xs">
                            <div class="flex items-center justify-between px-3 py-2 rounded-xl ${item.pricePerDay > 0 ? 'bg-[#FFF4EF] text-[#1E1E1E]' : 'bg-emerald-50/80 text-emerald-900'}">
                                <span class="font-medium text-gray-600">Tarif Peminjaman:</span>
                                <span class="font-extrabold ${item.pricePerDay > 0 ? 'text-[#F45D22]' : 'text-emerald-700'}">${priceLabel}</span>
                            </div>
                            <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-gray-50 text-gray-700">
                                <span class="font-medium text-gray-500">Denda Keterlambatan:</span>
                                <span class="font-bold text-rose-600">${formatRupiah(item.finePerDay)} / hari</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Tombol Ajukan Pinjam -->
                <div class="px-5 py-3.5 bg-gray-50/80 border-t border-gray-100">
                    <button type="button" onclick="openPinjamModal('${item.id}')" ${!isAvailable ? 'disabled' : ''} class="w-full py-2.5 px-5 rounded-full text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                        isAvailable
                            ? 'bg-[#F45D22] hover:bg-[#DF4C14] text-white shadow-xs cursor-pointer'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }">
                        <i data-lucide="${isAvailable ? 'calendar-plus' : 'clock'}" class="w-4 h-4"></i>
                        <span>${isAvailable ? 'Ajukan Pinjam' : 'Menunggu Pengembalian'}</span>
                    </button>
                </div>
            </article>
        `;
    }).join('');

    lucide.createIcons({ root: grid });
}

// ==========================================
// 5. MODAL FORM PENGAJUAN PEMINJAMAN
// ==========================================
function openPinjamModal(itemId) {
    const item = items.find(i => i.id === itemId);
    if (!item || item.availableStock <= 0) return;

    tempSuratFile = null;
    tempBuktiAwalFile = null;
    document.getElementById('form-pengajuan').reset();
    document.getElementById('surat-preview-box').classList.add('hidden');
    document.getElementById('bukti-awal-preview-box').classList.add('hidden');

    document.getElementById('pinjam-item-id').value = item.id;
    document.getElementById('modal-pinjam-img').src = item.image;
    document.getElementById('modal-pinjam-code').textContent = item.id;
    document.getElementById('modal-pinjam-name').textContent = item.name;
    document.getElementById('modal-pinjam-desc').textContent = item.description || '';
    document.getElementById('modal-pinjam-stock').textContent = `Tersedia: ${item.availableStock} unit`;
    document.getElementById('modal-pinjam-price').textContent = item.pricePerDay > 0
        ? `${formatRupiah(item.pricePerDay)} / hari`
        : 'Gratis (Rp 0 / hari)';
    document.getElementById('modal-pinjam-fine').textContent = `${formatRupiah(item.finePerDay)} / hari`;

    const qtyInput = document.getElementById('pinjam-qty');
    qtyInput.max = item.availableStock;
    qtyInput.value = 1;
    document.getElementById('pinjam-max-note').textContent = `Maksimal: ${item.availableStock} unit`;

    const today = getRelativeDate(0);
    const tomorrow = getRelativeDate(1);
    document.getElementById('pinjam-start').value = today;
    document.getElementById('pinjam-start').min = today;
    document.getElementById('pinjam-end').value = tomorrow;
    document.getElementById('pinjam-end').min = today;

    syncCountersAndDanaUI();
    recalculatePinjamSummary();

    document.getElementById('modal-pinjam').classList.remove('hidden');
    lucide.createIcons({ root: document.getElementById('modal-pinjam') });
}

function closePinjamModal() {
    document.getElementById('modal-pinjam').classList.add('hidden');
}

function recalculatePinjamSummary() {
    const itemId = document.getElementById('pinjam-item-id').value;
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    const qty = Math.max(1, parseInt(document.getElementById('pinjam-qty').value, 10) || 1);
    const startStr = document.getElementById('pinjam-start').value;
    const endStr = document.getElementById('pinjam-end').value;
    const days = calculateDurationDays(startStr, endStr);

    document.getElementById('pinjam-duration-pill').textContent = `${days} Hari`;

    const totalCost = qty * days * item.pricePerDay;
    document.getElementById('pinjam-cost-formula').textContent = `${qty} unit × ${days} hari × ${formatRupiah(item.pricePerDay)}`;
    document.getElementById('pinjam-total-cost').textContent = totalCost > 0 ? formatRupiah(totalCost) : 'Gratis (Rp 0)';

    const danaBox = document.getElementById('dana-payment-box');
    const freeNote = document.getElementById('free-item-note');

    if (totalCost > 0) {
        danaBox.classList.remove('hidden');
        freeNote.classList.add('hidden');
    } else {
        danaBox.classList.add('hidden');
        freeNote.classList.remove('hidden');
    }
}

async function handleSuratUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const box = document.getElementById('surat-preview-box');
    const thumb = document.getElementById('surat-thumb-img');
    const pdfBadge = document.getElementById('surat-pdf-badge');
    document.getElementById('surat-file-name').textContent = file.name;

    if (file.type.startsWith('image/')) {
        const compressed = await compressImageToJpeg(file);
        tempSuratFile = { name: file.name, type: 'image/jpeg', data: compressed };
        thumb.src = compressed;
        thumb.classList.remove('hidden');
        pdfBadge.classList.add('hidden');
    } else {
        const reader = new FileReader();
        reader.onload = function(ev) {
            const dataUrl = file.size <= 450000 ? ev.target.result : SAMPLE_SURAT_SVG;
            tempSuratFile = { name: file.name, type: 'application/pdf', data: dataUrl };
        };
        reader.readAsDataURL(file);
        thumb.classList.add('hidden');
        pdfBadge.classList.remove('hidden');
    }

    box.classList.remove('hidden');
    lucide.createIcons({ root: box });
}

function clearSuratFile() {
    tempSuratFile = null;
    document.getElementById('pinjam-surat-file').value = '';
    document.getElementById('surat-preview-box').classList.add('hidden');
}

async function handleBuktiAwalUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const compressed = await compressImageToJpeg(file);
    tempBuktiAwalFile = { name: file.name, data: compressed };
    document.getElementById('bukti-awal-img').src = compressed;
    document.getElementById('bukti-awal-name').textContent = file.name;
    document.getElementById('bukti-awal-preview-box').classList.remove('hidden');
}

function clearBuktiAwalFile() {
    tempBuktiAwalFile = null;
    document.getElementById('pinjam-bukti-file').value = '';
    document.getElementById('bukti-awal-preview-box').classList.add('hidden');
}

function handleSubmitPengajuan(e) {
    e.preventDefault();
    const itemId = document.getElementById('pinjam-item-id').value;
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    const qty = parseInt(document.getElementById('pinjam-qty').value, 10);
    if (qty < 1 || qty > item.availableStock) {
        showToast(`Jumlah unit harus antara 1 s.d. ${item.availableStock} unit.`, 'error');
        return;
    }

    const startDate = document.getElementById('pinjam-start').value;
    const endDate = document.getElementById('pinjam-end').value;
    if (endDate < startDate) {
        showToast('Tanggal kembali tidak boleh lebih awal dari tanggal pinjam.', 'error');
        return;
    }

    if (!tempSuratFile) {
        showToast('Wajib mengunggah Surat Permohonan Peminjaman!', 'error');
        return;
    }

    const durationDays = calculateDurationDays(startDate, endDate);
    const totalCost = qty * durationDays * item.pricePerDay;

    if (totalCost > 0 && !tempBuktiAwalFile) {
        showToast(`Total biaya sewa ${formatRupiah(totalCost)}. Wajib mengunggah Bukti Pembayaran DANA!`, 'error');
        return;
    }

    const bookingCode = generateRandomBookingCode();
    const borrowerName = document.getElementById('pinjam-nama').value.trim();
    const whatsapp = document.getElementById('pinjam-wa').value.trim();
    const organization = document.getElementById('pinjam-org').value.trim();

    const newReq = {
        bookingCode,
        itemId: item.id,
        itemName: item.name,
        itemImage: item.image,
        borrowerName,
        whatsapp,
        organization,
        quantity: qty,
        startDate,
        endDate,
        durationDays,
        pricePerDay: item.pricePerDay,
        finePerDay: item.finePerDay,
        totalCost,
        suratName: tempSuratFile.name,
        suratType: tempSuratFile.type,
        suratData: tempSuratFile.data,
        paymentProofData: tempBuktiAwalFile ? tempBuktiAwalFile.data : null,
        beforePhoto: null,
        beforeNote: '',
        afterPhoto: null,
        afterNote: '',
        fineProofData: null,
        fineAmountPaid: 0,
        status: 'Menunggu Persetujuan',
        adminNote: '',
        createdAt: 'Baru saja'
    };

    requests.unshift(newReq);
    saveAppState();
    closePinjamModal();

    // Tampilkan Modal Kode Booking Acak + Tombol Kirim WA
    document.getElementById('success-booking-code').textContent = bookingCode;
    document.getElementById('success-booking-wa').textContent = whatsapp;

    const waClean = whatsapp.replace(/\D/g, '').replace(/^0/, '62');
    const waText = encodeURIComponent(
        `Halo *${borrowerName}* (${organization}), berikut detail pengajuan inventaris *HiPort HIMATRONIKA-AI*:\n\n` +
        `• Kode Booking: *${bookingCode}*\n` +
        `• Barang: ${item.name} (${qty} unit)\n` +
        `• Jadwal: ${formatDateIndo(startDate)} s.d. ${formatDateIndo(endDate)}\n\n` +
        `Simpan Kode Booking ini untuk melacak status & pengembalian barang.`
    );
    document.getElementById('btn-share-wa').href = `https://wa.me/${waClean}?text=${waText}`;

    document.getElementById('modal-booking-success').classList.remove('hidden');
    lucide.createIcons({ root: document.getElementById('modal-booking-success') });
}

function copySuccessBookingCode() {
    const code = document.getElementById('success-booking-code').textContent;
    copyTextToClipboard(code, `Kode Booking ${code} berhasil disalin!`);
}

function closeBookingSuccessModal() {
    document.getElementById('modal-booking-success').classList.add('hidden');
}

// ==========================================
// 6. HALAMAN LACAK & PENGEMBALIAN (USER)
// ==========================================
function handleTrackBooking(e) {
    e.preventDefault();
    const codeInput = document.getElementById('track-code').value.trim().toUpperCase();
    const waInput = document.getElementById('track-wa').value.trim().replace(/\D/g, '');

    const matched = requests.find(r =>
        r.bookingCode.toUpperCase() === codeInput &&
        r.whatsapp.replace(/\D/g, '') === waInput
    );

    if (!matched) {
        activeTrackedCode = '';
        document.getElementById('tracking-result-container').innerHTML = `
            <div class="bg-rose-50 border border-rose-200 rounded-2xl p-8 text-center space-y-2">
                <div class="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
                    <i data-lucide="search-x" class="w-6 h-6"></i>
                </div>
                <h4 class="text-base font-extrabold text-rose-900">Data Peminjaman Tidak Cocok</h4>
                <p class="text-xs sm:text-sm text-rose-700 max-w-md mx-auto">
                    Pastikan <strong>Kode Booking Acak</strong> dan <strong>Nomor WhatsApp</strong> sesuai dengan data saat pengajuan.
                </p>
            </div>
        `;
        lucide.createIcons({ root: document.getElementById('tracking-result-container') });
        return;
    }

    activeTrackedCode = matched.bookingCode;
    renderTrackedBooking(matched.bookingCode);
}

function renderTrackedBooking(bookingCode) {
    const req = requests.find(r => r.bookingCode === bookingCode);
    const container = document.getElementById('tracking-result-container');
    if (!req) return;

    const overdue = calculateOverdueDetails(req);

    // Stepper 5 Tahap sesuai spesifikasi
    const steps = [
        { num: 1, label: 'Menunggu Persetujuan Pengurus' },
        { num: 2, label: 'Disetujui & Serah Terima (Foto Before)' },
        { num: 3, label: 'Sedang Dipinjam' },
        { num: 4, label: 'Menunggu Verifikasi Pengembalian (After)' },
        { num: 5, label: 'Selesai / Dikembalikan' }
    ];

    let currentStep = 1;
    if (req.status === 'Menunggu Persetujuan') currentStep = 1;
    else if (req.status === 'Disetujui - Siap Diambil') currentStep = 2;
    else if (req.status === 'Sedang Dipinjam') currentStep = 3;
    else if (req.status === 'Menunggu Verifikasi Pengembalian') currentStep = 4;
    else if (req.status === 'Selesai / Dikembalikan' || req.status === 'Ada Masalah Kerusakan') currentStep = 5;

    const isRejected = req.status === 'Ditolak';

    const stepperHtml = isRejected ? `
        <div class="bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-center gap-3 text-rose-800 text-xs sm:text-sm font-bold">
            <i data-lucide="x-circle" class="w-5 h-5 text-rose-600 shrink-0"></i>
            <span>Status: Pengajuan Ditolak oleh Pengurus Logistik</span>
        </div>
    ` : `
        <div class="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
            ${steps.map(s => {
                const isDone = s.num < currentStep;
                const isActive = s.num === currentStep;
                const cls = isDone
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : isActive
                    ? 'bg-[#F45D22] border-[#F45D22] text-white shadow-xs'
                    : 'bg-gray-50 border-gray-200 text-gray-400';
                return `
                    <div class="p-3 rounded-xl border flex flex-col justify-center items-center text-center gap-1 ${cls}">
                        <span class="text-[11px] font-extrabold uppercase tracking-wider">Tahap ${s.num}</span>
                        <span class="text-[11px] font-semibold leading-snug">${s.label}</span>
                    </div>
                `;
            }).join('')}
        </div>
    `;

    container.innerHTML = `
        <div class="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs">
            <div class="px-5 sm:px-6 py-4 bg-[#1E1E1E] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div class="flex items-center gap-2.5">
                    <span class="font-mono font-extrabold text-base sm:text-lg text-[#FF8C42]">${req.bookingCode}</span>
                    <span class="text-xs font-bold px-3 py-0.5 rounded-full bg-white/15 text-white">${req.status}</span>
                </div>
                <span class="text-xs text-gray-300">Diajukan: ${req.createdAt}</span>
            </div>

            <div class="p-5 sm:p-6 space-y-6">
                ${stepperHtml}

                <!-- Detail Peminjaman -->
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div class="lg:col-span-5 flex items-center gap-4 p-4 rounded-2xl bg-[#FFF4EF]/60 border border-[#F45D22]/20">
                        <img src="${req.itemImage}" alt="${req.itemName}" class="w-24 aspect-[16/10] rounded-xl object-cover border border-gray-200 shrink-0">
                        <div class="space-y-1">
                            <span class="text-xs font-extrabold text-[#F45D22]">${req.quantity} Unit Dipinjam</span>
                            <h4 class="text-base font-extrabold text-[#1E1E1E] leading-snug">${req.itemName}</h4>
                            <p class="text-xs text-gray-600">Biaya Sewa: <strong>${req.totalCost > 0 ? formatRupiah(req.totalCost) : 'Gratis (Rp 0)'}</strong></p>
                        </div>
                    </div>

                    <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-gray-50 p-4 rounded-2xl border border-gray-200">
                        <div>
                            <span class="text-gray-400 block">UKM / Organisasi Peminjam</span>
                            <span class="font-extrabold text-[#1E1E1E] text-sm block mt-0.5">${req.organization}</span>
                        </div>
                        <div>
                            <span class="text-gray-400 block">Penanggung Jawab</span>
                            <span class="font-extrabold text-[#1E1E1E] text-sm block mt-0.5">${req.borrowerName}</span>
                            <span class="text-gray-500">WA: ${req.whatsapp}</span>
                        </div>
                        <div class="sm:col-span-2 pt-2 border-t border-gray-200 flex flex-wrap items-center justify-between gap-2">
                            <span>Jadwal: <strong>${formatDateIndo(req.startDate)}</strong> s.d. <strong>${formatDateIndo(req.endDate)}</strong> (${req.durationDays} Hari)</span>
                            <div class="flex items-center gap-2">
                                <button type="button" onclick="openDocViewer('${req.bookingCode}', 'surat')" class="font-bold text-[#F45D22] hover:underline">Lihat Surat</button>
                                ${req.paymentProofData ? `<span>•</span><button type="button" onclick="openDocViewer('${req.bookingCode}', 'payment')" class="font-bold text-dana-600 hover:underline">Bukti DANA</button>` : ''}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Galeri Dokumentasi Foto Before & After -->
                ${(req.beforePhoto || req.afterPhoto) ? `
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        ${req.beforePhoto ? `
                            <div class="p-4 rounded-2xl border border-[#F45D22]/30 bg-[#FFF4EF]/40 space-y-2">
                                <span class="text-xs font-extrabold text-[#F45D22] flex items-center gap-1.5">
                                    <i data-lucide="camera" class="w-4 h-4"></i> Foto Kondisi Awal (Before)
                                </span>
                                <img src="${req.beforePhoto}" alt="Foto Before" class="w-full h-44 object-contain bg-white rounded-xl border border-gray-200">
                                ${req.beforeNote ? `<p class="text-xs text-gray-600">${req.beforeNote}</p>` : ''}
                            </div>
                        ` : ''}
                        ${req.afterPhoto ? `
                            <div class="p-4 rounded-2xl border border-purple-200 bg-purple-50/40 space-y-2">
                                <span class="text-xs font-extrabold text-purple-900 flex items-center gap-1.5">
                                    <i data-lucide="camera" class="w-4 h-4 text-purple-600"></i> Foto Kondisi Akhir (After)
                                </span>
                                <img src="${req.afterPhoto}" alt="Foto After" class="w-full h-44 object-contain bg-white rounded-xl border border-gray-200">
                                ${req.afterNote ? `<p class="text-xs text-gray-600">${req.afterNote}</p>` : ''}
                            </div>
                        ` : ''}
                    </div>
                ` : ''}

                <!-- Tahap 2: Tombol Unggah Foto Before Saat Serah Terima -->
                ${req.status === 'Disetujui - Siap Diambil' ? `
                    <div class="p-4 sm:p-5 rounded-2xl bg-[#FFF4EF] border border-[#F45D22]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div class="space-y-1">
                            <h5 class="text-sm font-extrabold text-[#1E1E1E]">Pengajuan Disetujui! Unggah Foto Kondisi Awal (Before)</h5>
                            <p class="text-xs text-gray-600">Saat menerima barang dari pengurus, unggah Foto Kondisi Awal (Before) untuk memulai masa peminjaman.</p>
                        </div>
                        <button type="button" onclick="openFotoBeforeModal('${req.bookingCode}')" class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-[#F45D22] hover:bg-[#DF4C14] text-white shrink-0">
                            <i data-lucide="camera" class="w-4 h-4"></i>
                            <span>Unggah Foto Before</span>
                        </button>
                    </div>
                ` : ''}

                <!-- Tahap 3: Status Sedang Dipinjam + Info Sisa Hari / Denda + Ajukan Pengembalian -->
                ${req.status === 'Sedang Dipinjam' ? `
                    <div class="p-4 sm:p-5 rounded-2xl ${overdue.isOverdue ? 'bg-rose-50 border-rose-200' : 'bg-blue-50 border-blue-200'} border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div class="space-y-1">
                            <h5 class="text-sm font-extrabold ${overdue.isOverdue ? 'text-rose-900' : 'text-blue-950'}">
                                ${overdue.isOverdue
                                    ? `Terlambat ${overdue.overdueDays} Hari • Denda Otomatis: ${formatRupiah(overdue.totalFine)}`
                                    : 'Barang Sedang Dipinjam'}
                            </h5>
                            <p class="text-xs ${overdue.isOverdue ? 'text-rose-700' : 'text-blue-800'}">
                                ${overdue.isOverdue
                                    ? `Kalkulasi denda: ${overdue.overdueDays} hari × ${formatRupiah(req.finePerDay)}/hari. Wajib unggah Foto After & bukti transfer denda ke DANA (${danaConfig.number}).`
                                    : 'Selesai digunakan? Klik Ajukan Pengembalian dan wajib unggah Foto Kondisi Akhir (After).'}
                            </p>
                        </div>
                        <button type="button" onclick="openReturnAfterModal('${req.bookingCode}')" class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold ${overdue.isOverdue ? 'bg-rose-600 hover:bg-rose-700' : 'bg-purple-600 hover:bg-purple-700'} text-white shrink-0">
                            <i data-lucide="package-check" class="w-4 h-4"></i>
                            <span>Ajukan Pengembalian</span>
                        </button>
                    </div>
                ` : ''}

                <!-- Tahap 4: Menunggu Verifikasi Pengembalian -->
                ${req.status === 'Menunggu Verifikasi Pengembalian' ? `
                    <div class="p-4 rounded-2xl bg-purple-50 border border-purple-200 text-xs sm:text-sm text-purple-950 flex items-center gap-3">
                        <i data-lucide="clock" class="w-5 h-5 text-purple-600 shrink-0"></i>
                        <span><strong>Menunggu Verifikasi Pengembalian:</strong> Pengurus sedang memeriksa kesesuaian Foto Before &amp; Foto After barang Anda.</span>
                    </div>
                ` : ''}

                <!-- Catatan Pengurus -->
                ${req.adminNote ? `
                    <div class="p-3.5 rounded-xl text-xs border ${req.status === 'Ditolak' || req.status === 'Ada Masalah Kerusakan' ? 'bg-rose-50 border-rose-200 text-rose-800' : 'bg-gray-50 border-gray-200 text-gray-700'}">
                        <span class="font-extrabold block mb-0.5">Catatan Pengurus Logistik:</span>
                        <span>${req.adminNote}</span>
                    </div>
                ` : ''}
            </div>
        </div>
    `;

    lucide.createIcons({ root: container });
}

// ==========================================
// 7. MODAL FOTO BEFORE & FOTO AFTER
// ==========================================
function openFotoBeforeModal(bookingCode) {
    const req = requests.find(r => r.bookingCode === bookingCode);
    if (!req) return;

    tempFotoBeforeData = null;
    document.getElementById('before-booking-code').value = req.bookingCode;
    document.getElementById('before-code-label').textContent = req.bookingCode;
    document.getElementById('before-item-label').textContent = `${req.itemName} (${req.quantity} unit)`;
    document.getElementById('input-foto-before').value = '';
    document.getElementById('before-note-input').value = '';
    document.getElementById('preview-before-box').classList.add('hidden');

    document.getElementById('modal-foto-before').classList.remove('hidden');
    lucide.createIcons({ root: document.getElementById('modal-foto-before') });
}

function closeFotoBeforeModal() {
    document.getElementById('modal-foto-before').classList.add('hidden');
}

async function handlePreviewFotoBefore(event) {
    const file = event.target.files[0];
    if (!file) return;

    tempFotoBeforeData = await compressImageToJpeg(file);
    document.getElementById('img-preview-before').src = tempFotoBeforeData;
    document.getElementById('preview-before-box').classList.remove('hidden');
}

function handleSubmitFotoBefore(e) {
    e.preventDefault();
    const code = document.getElementById('before-booking-code').value;
    const req = requests.find(r => r.bookingCode === code);
    if (!req) return;

    if (!tempFotoBeforeData) {
        showToast('Wajib mengunggah Foto Kondisi Awal (Before)!', 'error');
        return;
    }

    req.beforePhoto = tempFotoBeforeData;
    req.beforeNote = document.getElementById('before-note-input').value.trim() || 'Kondisi awal lengkap dan baik.';
    req.status = 'Sedang Dipinjam';
    req.adminNote = 'Barang telah diterima dengan dokumentasi Foto Before.';

    saveAppState();
    closeFotoBeforeModal();
    showToast('Foto Before tersimpan! Status: Sedang Dipinjam.');

    if (currentSection === 'admin') renderAdminDashboard();
    if (currentSection === 'lacak' && activeTrackedCode === code) renderTrackedBooking(code);
}

function openReturnAfterModal(bookingCode) {
    const req = requests.find(r => r.bookingCode === bookingCode);
    if (!req) return;

    tempFotoAfterData = null;
    tempFineProofData = null;
    const overdue = calculateOverdueDetails(req);

    document.getElementById('return-booking-code').value = req.bookingCode;
    document.getElementById('return-code-label').textContent = req.bookingCode;
    document.getElementById('return-item-label').textContent = `${req.itemName} (${req.quantity} unit)`;
    document.getElementById('input-foto-after').value = '';
    document.getElementById('return-condition-note').value = '';
    document.getElementById('preview-after-box').classList.add('hidden');
    document.getElementById('input-fine-proof').value = '';
    document.getElementById('preview-fine-box').classList.add('hidden');

    const fineBox = document.getElementById('return-fine-box');
    if (overdue.isOverdue && overdue.totalFine > 0) {
        fineBox.classList.remove('hidden');
        document.getElementById('return-fine-formula').textContent = `Terlambat ${overdue.overdueDays} hari × ${formatRupiah(req.finePerDay)}/hari = ${formatRupiah(overdue.totalFine)}`;
        syncCountersAndDanaUI();
    } else {
        fineBox.classList.add('hidden');
    }

    document.getElementById('modal-return-after').classList.remove('hidden');
    lucide.createIcons({ root: document.getElementById('modal-return-after') });
}

function closeReturnAfterModal() {
    document.getElementById('modal-return-after').classList.add('hidden');
}

async function handlePreviewFotoAfter(event) {
    const file = event.target.files[0];
    if (!file) return;

    tempFotoAfterData = await compressImageToJpeg(file);
    document.getElementById('img-preview-after').src = tempFotoAfterData;
    document.getElementById('preview-after-box').classList.remove('hidden');
}

async function handlePreviewFineProof(event) {
    const file = event.target.files[0];
    if (!file) return;

    tempFineProofData = await compressImageToJpeg(file);
    document.getElementById('img-preview-fine').src = tempFineProofData;
    document.getElementById('preview-fine-box').classList.remove('hidden');
}

function handleSubmitReturnAfter(e) {
    e.preventDefault();
    const code = document.getElementById('return-booking-code').value;
    const req = requests.find(r => r.bookingCode === code);
    if (!req) return;

    if (!tempFotoAfterData) {
        showToast('Wajib mengunggah Foto Kondisi Akhir (After) sebelum mengembalikan barang!', 'error');
        return;
    }

    const overdue = calculateOverdueDetails(req);
    if (overdue.isOverdue && overdue.totalFine > 0 && !tempFineProofData) {
        showToast(`Wajib mengunggah Bukti Transfer Denda DANA sebesar ${formatRupiah(overdue.totalFine)}!`, 'error');
        return;
    }

    req.afterPhoto = tempFotoAfterData;
    req.afterNote = document.getElementById('return-condition-note').value.trim();
    if (overdue.isOverdue && overdue.totalFine > 0) {
        req.fineProofData = tempFineProofData;
        req.fineAmountPaid = overdue.totalFine;
    }
    req.status = 'Menunggu Verifikasi Pengembalian';

    saveAppState();
    closeReturnAfterModal();
    renderTrackedBooking(code);
    showToast('Pengajuan pengembalian & Foto After terkirim! Menunggu verifikasi pengurus.');
}

// ==========================================
// 8. DASHBOARD PENGURUS / ADMIN (3 TAB)
// ==========================================
function switchAdminTab(tab) {
    currentAdminTab = tab;
    ['antrean', 'aktif', 'inventaris'].forEach(t => {
        const btn = document.getElementById(`admin-tab-${t}`);
        const panel = document.getElementById(`admin-content-${t}`);
        if (t === tab) {
            btn.className = 'inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap bg-[#F45D22] text-white shadow-2xs transition-all';
            panel.classList.remove('hidden');
        } else {
            btn.className = 'inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap text-[#1E1E1E] hover:bg-white transition-all';
            panel.classList.add('hidden');
        }
    });
    renderAdminDashboard();
}

function renderAdminDashboard() {
    syncCountersAndDanaUI();
    renderAdminPendingList();
    renderAdminActiveList();
    renderAdminItemsTable();
    lucide.createIcons();
}

function renderAdminPendingList() {
    const container = document.getElementById('admin-pending-list');
    const pending = requests.filter(r => r.status === 'Menunggu Persetujuan');

    if (pending.length === 0) {
        container.innerHTML = `
            <div class="bg-gray-50 border border-gray-200 rounded-2xl p-8 text-center">
                <p class="text-sm font-bold text-[#1E1E1E]">Tidak ada antrean pengajuan baru.</p>
                <p class="text-xs text-gray-500 mt-1">Semua permohonan masuk telah diproses.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = pending.map(req => {
        const item = items.find(i => i.id === req.itemId);
        const avail = item ? item.availableStock : 0;

        return `
            <div class="border border-gray-200 hover:border-[#F45D22]/40 rounded-2xl p-4 sm:p-5 bg-white transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div class="space-y-3 flex-1">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="text-xs font-mono font-extrabold bg-[#1E1E1E] text-white px-2.5 py-0.5 rounded">${req.bookingCode}</span>
                        <span class="text-xs font-bold bg-[#FFF4EF] text-[#F45D22] px-2.5 py-0.5 rounded-full">Menunggu Persetujuan</span>
                        <span class="text-xs text-gray-400">• ${req.createdAt}</span>
                    </div>

                    <div class="flex items-center gap-3.5">
                        <img src="${req.itemImage}" alt="${req.itemName}" class="w-16 h-11 rounded-xl object-cover border border-gray-200 shrink-0">
                        <div>
                            <h4 class="text-base font-extrabold text-[#1E1E1E]">${req.itemName} — <span class="text-[#F45D22]">${req.quantity} Unit</span></h4>
                            <p class="text-xs text-gray-500">Sisa stok saat ini: <strong class="${avail >= req.quantity ? 'text-emerald-600' : 'text-rose-600'}">${avail} unit</strong></p>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                        <div>
                            <span class="text-gray-400 block">UKM / Organisasi</span>
                            <span class="font-extrabold text-[#1E1E1E]">${req.organization}</span>
                            <span class="text-gray-500 block">${req.borrowerName} (${req.whatsapp})</span>
                        </div>
                        <div>
                            <span class="text-gray-400 block">Durasi Peminjaman</span>
                            <span class="font-extrabold text-[#1E1E1E]">${req.durationDays} Hari</span>
                            <span class="text-gray-500 block">${formatDateIndo(req.startDate)} s.d. ${formatDateIndo(req.endDate)}</span>
                        </div>
                        <div>
                            <span class="text-gray-400 block">Biaya Peminjaman</span>
                            <span class="font-extrabold ${req.totalCost > 0 ? 'text-dana-700' : 'text-emerald-700'}">
                                ${req.totalCost > 0 ? formatRupiah(req.totalCost) + ' (DANA)' : 'Gratis (Rp 0)'}
                            </span>
                        </div>
                    </div>

                    <div class="flex flex-wrap items-center gap-2">
                        <button type="button" onclick="openDocViewer('${req.bookingCode}', 'surat')" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#FFF4EF] hover:bg-[#F45D22] text-[#F45D22] hover:text-white transition-colors">
                            <i data-lucide="file-text" class="w-3.5 h-3.5"></i>
                            <span>Preview Surat Permohonan</span>
                        </button>
                        ${req.paymentProofData ? `
                            <button type="button" onclick="openDocViewer('${req.bookingCode}', 'payment')" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-sky-50 hover:bg-dana-500 text-dana-700 hover:text-white border border-sky-200 transition-colors">
                                <i data-lucide="receipt" class="w-3.5 h-3.5"></i>
                                <span>Preview Bukti Bayar DANA</span>
                            </button>
                        ` : ''}
                    </div>
                </div>

                <div class="flex sm:flex-row lg:flex-col gap-2 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-gray-100">
                    <button type="button" onclick="approveRequest('${req.bookingCode}')" class="flex-1 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white">
                        <i data-lucide="check" class="w-4 h-4"></i>
                        <span>Setujui</span>
                    </button>
                    <button type="button" onclick="openTolakModal('${req.bookingCode}')" class="flex-1 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200">
                        <i data-lucide="x" class="w-4 h-4"></i>
                        <span>Tolak</span>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function approveRequest(bookingCode) {
    const req = requests.find(r => r.bookingCode === bookingCode);
    if (!req) return;

    const item = items.find(i => i.id === req.itemId);
    if (!item || item.availableStock < req.quantity) {
        showToast(`Stok "${req.itemName}" tidak mencukupi (${item ? item.availableStock : 0} unit tersedia).`, 'error');
        return;
    }

    item.availableStock -= req.quantity;
    req.status = 'Disetujui - Siap Diambil';
    req.adminNote = 'Permohonan disetujui. Silakan ambil barang dan unggah Foto Kondisi Awal (Before).';

    saveAppState();
    renderAdminDashboard();
    showToast(`Pengajuan ${req.bookingCode} disetujui! Stok otomatis berkurang ${req.quantity} unit.`);
}

function openTolakModal(bookingCode) {
    document.getElementById('tolak-booking-code').value = bookingCode;
    document.getElementById('tolak-alasan').value = '';
    document.getElementById('modal-tolak').classList.remove('hidden');
    lucide.createIcons({ root: document.getElementById('modal-tolak') });
}

function closeTolakModal() {
    document.getElementById('modal-tolak').classList.add('hidden');
}

function handleConfirmTolak(e) {
    e.preventDefault();
    const code = document.getElementById('tolak-booking-code').value;
    const alasan = document.getElementById('tolak-alasan').value.trim();

    const req = requests.find(r => r.bookingCode === code);
    if (!req) return;

    req.status = 'Ditolak';
    req.adminNote = alasan;

    saveAppState();
    closeTolakModal();
    renderAdminDashboard();
    showToast(`Pengajuan ${code} ditolak.`, 'warning');
}

function renderAdminActiveList() {
    const container = document.getElementById('admin-active-list');
    const list = requests.filter(r => r.status !== 'Menunggu Persetujuan');

    if (list.length === 0) {
        container.innerHTML = `<p class="text-sm text-gray-500 text-center py-6">Belum ada transaksi peminjaman aktif.</p>`;
        return;
    }

    container.innerHTML = list.map(req => {
        const overdue = calculateOverdueDetails(req);

        let badgeCls = 'bg-gray-100 text-gray-700';
        if (req.status === 'Disetujui - Siap Diambil') badgeCls = 'bg-[#FFF4EF] text-[#F45D22] border border-[#F45D22]/30';
        else if (req.status === 'Sedang Dipinjam') badgeCls = 'bg-blue-50 text-blue-700 border border-blue-200';
        else if (req.status === 'Menunggu Verifikasi Pengembalian') badgeCls = 'bg-purple-100 text-purple-800 border border-purple-300';
        else if (req.status === 'Selesai / Dikembalikan') badgeCls = 'bg-emerald-50 text-emerald-700 border border-emerald-200';
        else if (req.status === 'Ada Masalah Kerusakan' || req.status === 'Ditolak') badgeCls = 'bg-rose-100 text-rose-800 border border-rose-300';

        return `
            <div class="border ${req.status === 'Menunggu Verifikasi Pengembalian' ? 'border-purple-300 bg-purple-50/20' : overdue.isOverdue ? 'border-rose-300 bg-rose-50/20' : 'border-gray-200 bg-white'} rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div class="space-y-2 flex-1">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="text-xs font-mono font-extrabold bg-[#1E1E1E] text-white px-2.5 py-0.5 rounded">${req.bookingCode}</span>
                        <span class="text-xs font-bold px-3 py-0.5 rounded-full ${badgeCls}">${req.status}</span>
                        ${overdue.isOverdue ? `<span class="text-xs font-extrabold bg-rose-600 text-white px-2.5 py-0.5 rounded-full">Telat ${overdue.overdueDays} Hari • Denda ${formatRupiah(overdue.totalFine)}</span>` : ''}
                    </div>

                    <h4 class="text-sm sm:text-base font-extrabold text-[#1E1E1E]">
                        ${req.itemName} <span class="text-[#F45D22]">(${req.quantity} unit)</span> — <span>${req.organization}</span>
                    </h4>

                    <p class="text-xs text-gray-600">
                        Peminjam: <strong>${req.borrowerName}</strong> (${req.whatsapp}) • Jadwal: ${formatDateIndo(req.startDate)} s.d. <strong>${formatDateIndo(req.endDate)}</strong>
                    </p>

                    <div class="flex flex-wrap items-center gap-2 pt-1">
                        <button type="button" onclick="openDocViewer('${req.bookingCode}', 'surat')" class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-gray-700">
                            <i data-lucide="file-text" class="w-3.5 h-3.5"></i> Surat
                        </button>
                        ${req.paymentProofData ? `
                            <button type="button" onclick="openDocViewer('${req.bookingCode}', 'payment')" class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 hover:bg-sky-100 text-dana-700 border border-sky-200">
                                <i data-lucide="receipt" class="w-3.5 h-3.5"></i> Bukti DANA
                            </button>
                        ` : ''}
                        ${req.beforePhoto ? `
                            <button type="button" onclick="openDocViewer('${req.bookingCode}', 'before')" class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#FFF4EF] hover:bg-[#F45D22] text-[#F45D22] hover:text-white transition-colors">
                                <i data-lucide="camera" class="w-3.5 h-3.5"></i> Foto Before
                            </button>
                        ` : ''}
                        ${req.afterPhoto ? `
                            <button type="button" onclick="openDocViewer('${req.bookingCode}', 'after')" class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white border border-purple-200 transition-colors">
                                <i data-lucide="camera" class="w-3.5 h-3.5"></i> Foto After
                            </button>
                        ` : ''}
                    </div>
                </div>

                <div class="flex flex-wrap sm:flex-nowrap lg:flex-col gap-2 shrink-0">
                    ${req.status === 'Disetujui - Siap Diambil' ? `
                        <button type="button" onclick="openFotoBeforeModal('${req.bookingCode}')" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold bg-[#F45D22] hover:bg-[#DF4C14] text-white">
                            <i data-lucide="camera" class="w-4 h-4"></i>
                            <span>Serah Terima (Unggah Before)</span>
                        </button>
                    ` : ''}

                    ${req.status === 'Sedang Dipinjam' ? `
                        <button type="button" onclick="simulateLateDays('${req.bookingCode}', 2)" class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200">
                            <i data-lucide="fast-forward" class="w-3.5 h-3.5"></i>
                            <span>Simulasi Telat +2 Hari</span>
                        </button>
                    ` : ''}

                    ${req.status === 'Menunggu Verifikasi Pengembalian' ? `
                        <button type="button" onclick="openCompareModal('${req.bookingCode}')" class="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-xs">
                            <i data-lucide="columns-2" class="w-4 h-4"></i>
                            <span>Periksa Before vs After</span>
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
}

function simulateLateDays(bookingCode, daysOffset) {
    const req = requests.find(r => r.bookingCode === bookingCode);
    if (!req) return;

    const base = req.endDate > getRelativeDate(0) ? new Date(getRelativeDate(0) + 'T00:00:00') : new Date(req.endDate + 'T00:00:00');
    base.setDate(base.getDate() - daysOffset);
    req.endDate = base.toISOString().split('T')[0];

    saveAppState();
    renderAdminDashboard();
    showToast(`Simulasi: Tanggal kembali ${bookingCode} dimundurkan menjadi telat ${daysOffset} hari.`, 'warning');
}

function openCompareModal(bookingCode) {
    const req = requests.find(r => r.bookingCode === bookingCode);
    if (!req) return;

    const overdue = calculateOverdueDetails(req);
    document.getElementById('compare-booking-code').value = req.bookingCode;
    document.getElementById('compare-subtitle').textContent = `${req.bookingCode} • ${req.itemName} (${req.quantity} unit) — ${req.organization}`;
    document.getElementById('compare-img-before').src = req.beforePhoto || req.itemImage;
    document.getElementById('compare-note-before').textContent = req.beforeNote || 'Tidak ada catatan awal.';
    document.getElementById('compare-img-after').src = req.afterPhoto || req.itemImage;
    document.getElementById('compare-note-after').textContent = req.afterNote || 'Tidak ada catatan pengembalian.';
    document.getElementById('compare-admin-note').value = '';

    const fineBox = document.getElementById('compare-fine-box');
    if (overdue.isOverdue || req.fineProofData) {
        fineBox.classList.remove('hidden');
        const fineNominal = req.fineAmountPaid || overdue.totalFine;
        document.getElementById('compare-fine-amount').textContent = formatRupiah(fineNominal);
        const btnFine = document.getElementById('btn-compare-view-fine');
        if (req.fineProofData) {
            btnFine.classList.remove('hidden');
            btnFine.onclick = () => openDocViewer(req.bookingCode, 'fine');
        } else {
            btnFine.classList.add('hidden');
        }
    } else {
        fineBox.classList.add('hidden');
    }

    document.getElementById('modal-compare-ba').classList.remove('hidden');
    lucide.createIcons({ root: document.getElementById('modal-compare-ba') });
}

function closeCompareModal() {
    document.getElementById('modal-compare-ba').classList.add('hidden');
}

function handleAdminConfirmReturn() {
    const code = document.getElementById('compare-booking-code').value;
    const req = requests.find(r => r.bookingCode === code);
    if (!req) return;

    const item = items.find(i => i.id === req.itemId);
    if (item) {
        item.availableStock = Math.min(item.totalStock, item.availableStock + req.quantity);
    }

    const note = document.getElementById('compare-admin-note').value.trim();
    req.status = 'Selesai / Dikembalikan';
    req.adminNote = note || 'Foto Before & After sesuai, barang lengkap dan dalam kondisi baik. Stok dikembalikan.';

    saveAppState();
    closeCompareModal();
    renderAdminDashboard();
    showToast(`Pengembalian ${code} dikonfirmasi selesai! Stok bertambah ${req.quantity} unit.`);
}

function handleAdminMarkIssue() {
    const code = document.getElementById('compare-booking-code').value;
    const req = requests.find(r => r.bookingCode === code);
    if (!req) return;

    const note = document.getElementById('compare-admin-note').value.trim();
    if (!note) {
        showToast('Tuliskan keterangan kerusakan/masalah pada kolom catatan pengurus!', 'error');
        return;
    }

    req.status = 'Ada Masalah Kerusakan';
    req.adminNote = `Ada Masalah Kerusakan / Kekurangan: ${note}`;

    saveAppState();
    closeCompareModal();
    renderAdminDashboard();
    showToast(`Transaksi ${code} ditandai Ada Masalah Kerusakan.`, 'warning');
}

// ==========================================
// 9. LIGHTBOX PREVIEW LAMPIRAN
// ==========================================
function openDocViewer(bookingCode, type) {
    const req = requests.find(r => r.bookingCode === bookingCode);
    if (!req) return;

    const titleEl = document.getElementById('viewer-title');
    const bodyEl = document.getElementById('viewer-body');

    if (type === 'surat') {
        titleEl.textContent = `Surat Permohonan — ${req.organization} (${req.suratName})`;
        if (req.suratType === 'application/pdf' && req.suratData.startsWith('data:application/pdf')) {
            bodyEl.innerHTML = `<iframe src="${req.suratData}" class="w-full h-[60vh] rounded-xl border border-gray-300 bg-white"></iframe>`;
        } else {
            bodyEl.innerHTML = `<img src="${req.suratData}" alt="Surat Permohonan" class="max-h-[65vh] w-auto rounded-xl shadow-md border border-gray-200">`;
        }
    } else if (type === 'payment') {
        titleEl.textContent = `Bukti Pembayaran DANA — ${req.bookingCode} (${formatRupiah(req.totalCost)})`;
        bodyEl.innerHTML = `<img src="${req.paymentProofData}" alt="Bukti DANA" class="max-h-[65vh] w-auto rounded-xl shadow-md border border-gray-200">`;
    } else if (type === 'before') {
        titleEl.textContent = `Foto Kondisi Awal (Before) — ${req.bookingCode}`;
        bodyEl.innerHTML = `<img src="${req.beforePhoto}" alt="Foto Before" class="max-h-[65vh] w-auto rounded-xl shadow-md border border-gray-200">`;
    } else if (type === 'after') {
        titleEl.textContent = `Foto Kondisi Akhir (After) — ${req.bookingCode}`;
        bodyEl.innerHTML = `<img src="${req.afterPhoto}" alt="Foto After" class="max-h-[65vh] w-auto rounded-xl shadow-md border border-gray-200">`;
    } else if (type === 'fine') {
        titleEl.textContent = `Bukti Transfer Denda DANA — ${req.bookingCode}`;
        bodyEl.innerHTML = `<img src="${req.fineProofData}" alt="Bukti Denda" class="max-h-[65vh] w-auto rounded-xl shadow-md border border-gray-200">`;
    }

    document.getElementById('modal-doc-viewer').classList.remove('hidden');
    lucide.createIcons({ root: document.getElementById('modal-doc-viewer') });
}

function closeDocViewer() {
    document.getElementById('modal-doc-viewer').classList.add('hidden');
}

// ==========================================
// 10. KELOLA INVENTARIS & AKUN DANA (ADMIN)
// ==========================================
function resetAdminItemForm() {
    document.getElementById('form-admin-item').reset();
    document.getElementById('edit-item-id').value = '';
    document.getElementById('item-code').value = `INV-00${items.length + 1}`;
    document.getElementById('item-code').readOnly = false;
    document.getElementById('form-item-heading').innerHTML = `<i data-lucide="plus-circle" class="w-5 h-5 text-[#F45D22]"></i><span>Tambah Barang Inventaris Baru</span>`;
    document.getElementById('btn-submit-item').innerHTML = `<i data-lucide="save" class="w-4 h-4"></i><span>Simpan ke Katalog</span>`;
    document.getElementById('btn-cancel-edit-item').classList.add('hidden');
    document.getElementById('admin-file-label').textContent = 'Pilih File Foto Barang';

    tempAdminImageData = createEquipmentIllustration('ht');
    document.getElementById('admin-item-preview').src = tempAdminImageData;
    lucide.createIcons();
}

async function handleAdminImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const compressed = await compressImageToJpeg(file);
    tempAdminImageData = compressed;
    document.getElementById('admin-item-preview').src = compressed;
    document.getElementById('admin-file-label').textContent = file.name;
    document.getElementById('item-image-url').value = '';
}

function handleAdminImageUrlInput() {
    const url = document.getElementById('item-image-url').value.trim();
    if (url) {
        tempAdminImageData = url;
        document.getElementById('admin-item-preview').src = url;
    }
}

function handleSaveAdminItem(e) {
    e.preventDefault();
    const editId = document.getElementById('edit-item-id').value;
    const code = document.getElementById('item-code').value.trim().toUpperCase();
    const name = document.getElementById('item-name').value.trim();
    const description = document.getElementById('item-desc').value.trim();
    const totalStock = parseInt(document.getElementById('item-stock').value, 10);
    const pricePerDay = parseInt(document.getElementById('item-price').value, 10) || 0;
    const finePerDay = parseInt(document.getElementById('item-fine').value, 10) || 0;
    const image = tempAdminImageData || createEquipmentIllustration('ht');

    if (editId) {
        const idx = items.findIndex(i => i.id === editId);
        if (idx === -1) return;

        const borrowed = items[idx].totalStock - items[idx].availableStock;
        if (totalStock < borrowed) {
            showToast(`Total stok tidak boleh kurang dari unit yang sedang dipinjam (${borrowed} unit).`, 'error');
            return;
        }

        items[idx] = {
            ...items[idx],
            name,
            description,
            totalStock,
            availableStock: totalStock - borrowed,
            pricePerDay,
            finePerDay,
            image
        };
        showToast(`Barang "${name}" berhasil diperbarui!`);
    } else {
        if (items.some(i => i.id.toUpperCase() === code)) {
            showToast(`Kode inventaris "${code}" sudah terdaftar!`, 'error');
            return;
        }

        items.push({
            id: code,
            name,
            description,
            totalStock,
            availableStock: totalStock,
            pricePerDay,
            finePerDay,
            estimatedAvailableDate: '',
            image
        });
        showToast(`Barang "${name}" berhasil ditambahkan ke katalog!`);
    }

    saveAppState();
    resetAdminItemForm();
    renderAdminDashboard();
}

function startEditAdminItem(itemId) {
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    document.getElementById('edit-item-id').value = item.id;
    document.getElementById('item-code').value = item.id;
    document.getElementById('item-code').readOnly = true;
    document.getElementById('item-name').value = item.name;
    document.getElementById('item-desc').value = item.description || '';
    document.getElementById('item-stock').value = item.totalStock;
    document.getElementById('item-price').value = item.pricePerDay;
    document.getElementById('item-fine').value = item.finePerDay;

    tempAdminImageData = item.image;
    document.getElementById('admin-item-preview').src = item.image;

    document.getElementById('form-item-heading').innerHTML = `<i data-lucide="edit-3" class="w-5 h-5 text-[#F45D22]"></i><span>Edit Barang: ${item.name}</span>`;
    document.getElementById('btn-submit-item').innerHTML = `<i data-lucide="check" class="w-4 h-4"></i><span>Simpan Perubahan</span>`;
    document.getElementById('btn-cancel-edit-item').classList.remove('hidden');

    document.getElementById('form-admin-item').scrollIntoView({ behavior: 'smooth', block: 'center' });
    lucide.createIcons();
}

function deleteAdminItem(itemId) {
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    const activeUse = requests.some(r =>
        r.itemId === itemId &&
        ['Disetujui - Siap Diambil', 'Sedang Dipinjam', 'Menunggu Verifikasi Pengembalian'].includes(r.status)
    );
    if (activeUse) {
        showToast(`Barang "${item.name}" sedang dalam peminjaman aktif dan tidak dapat dihapus.`, 'error');
        return;
    }

    items = items.filter(i => i.id !== itemId);
    saveAppState();
    renderAdminDashboard();
    showToast(`Barang "${item.name}" dihapus dari katalog.`, 'warning');
}

function renderAdminItemsTable() {
    const tbody = document.getElementById('admin-items-tbody');
    tbody.innerHTML = items.map(item => `
        <tr class="hover:bg-gray-50/80 transition-colors">
            <td class="py-3.5 px-4">
                <div class="flex items-center gap-3">
                    <img src="${item.image}" alt="${item.name}" class="w-14 h-9 rounded-lg object-cover border border-gray-200 shrink-0">
                    <div>
                        <span class="text-[11px] font-mono font-bold text-[#F45D22] block">${item.id}</span>
                        <span class="font-bold text-[#1E1E1E] block">${item.name}</span>
                        <span class="text-[11px] text-gray-500 line-clamp-1">${item.description || ''}</span>
                    </div>
                </div>
            </td>
            <td class="py-3.5 px-4 text-xs font-bold whitespace-nowrap ${item.pricePerDay > 0 ? 'text-[#F45D22]' : 'text-emerald-700'}">
                ${item.pricePerDay > 0 ? formatRupiah(item.pricePerDay) : 'Gratis (Rp 0)'}
            </td>
            <td class="py-3.5 px-4 text-xs font-bold text-rose-600 whitespace-nowrap">${formatRupiah(item.finePerDay)}</td>
            <td class="py-3.5 px-4 text-center text-xs whitespace-nowrap">
                <strong class="text-[#1E1E1E]">${item.availableStock}</strong> <span class="text-gray-400">/ ${item.totalStock} unit</span>
            </td>
            <td class="py-3.5 px-4 text-right whitespace-nowrap">
                <div class="inline-flex items-center gap-1.5">
                    <button type="button" onclick="startEditAdminItem('${item.id}')" class="p-2 rounded-full bg-[#FFF4EF] hover:bg-[#F45D22] text-[#F45D22] hover:text-white transition-colors" title="Edit barang">
                        <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
                    </button>
                    <button type="button" onclick="deleteAdminItem('${item.id}')" class="p-2 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white transition-colors" title="Hapus barang">
                        <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function handleSaveDanaSettings(e) {
    e.preventDefault();
    danaConfig.number = document.getElementById('setting-dana-number').value.trim();
    danaConfig.name = document.getElementById('setting-dana-name').value.trim();
    saveAppState();
    showToast('Pengaturan akun DANA Himatronika-AI berhasil diperbarui!');
}

// ==========================================
// 11. RESET DATA SIMULASI (ADMIN)
// ==========================================
function openResetModal() {
    document.getElementById('modal-reset').classList.remove('hidden');
    lucide.createIcons({ root: document.getElementById('modal-reset') });
}

function closeResetModal() {
    document.getElementById('modal-reset').classList.add('hidden');
}

function confirmResetData() {
    items = JSON.parse(JSON.stringify(INITIAL_ITEMS));
    requests = JSON.parse(JSON.stringify(INITIAL_REQUESTS));
    danaConfig = { ...INITIAL_DANA };
    activeTrackedCode = '';
    saveAppState();
    closeResetModal();
    resetAdminItemForm();
    updateNavbarUI();
    showToast('Data simulasi berhasil dikembalikan ke kondisi awal!');
}

// ==========================================
// 12. INISIALISASI HALAMAN
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    loadAppState();
    syncCountersAndDanaUI();
    resetAdminItemForm();
    updateNavbarUI();
    lucide.createIcons();
});
