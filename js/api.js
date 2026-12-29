/**
 * Lapisan API HiPort HIMATRONIKA-AI
 * - Jika HIPORT_CONFIG.APPS_SCRIPT_URL diisi: terhubung langsung ke Google Apps Script (Drive + Sheets).
 * - Jika APPS_SCRIPT_URL kosong: portal user berjalan dalam Mode Demo Lokal (localStorage).
 */

function isBackendConfigured() {
    return Boolean(window.HIPORT_CONFIG && window.HIPORT_CONFIG.APPS_SCRIPT_URL && window.HIPORT_CONFIG.APPS_SCRIPT_URL.trim());
}

async function callAppsScript(action, payload = {}) {
    const baseUrl = window.HIPORT_CONFIG.APPS_SCRIPT_URL.trim();
    const res = await fetch(baseUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify({ action, ...payload })
    });

    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();
    if (!data || data.ok === false) {
        throw new Error((data && data.message) || 'Terjadi kesalahan pada server Google Apps Script.');
    }
    return data;
}

// ==========================================
// DATA AWAL DEMO LOKAL (SAAT BACKEND BELUM DIATUR)
// ==========================================
const LOCAL_INITIAL_DANA = {
    number: '0812-3456-7890',
    name: 'Bendahara Logistik Himatronika-AI'
};

function getLocalInitialItems() {
    return [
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
}

function loadLocalState() {
    const keys = window.HIPORT_CONFIG.STORAGE_KEYS;
    const rawItems = localStorage.getItem(keys.ITEMS);
    const rawReqs = localStorage.getItem(keys.REQUESTS);
    const rawDana = localStorage.getItem(keys.DANA);

    let items = rawItems ? JSON.parse(rawItems) : getLocalInitialItems();
    let requests = rawReqs ? JSON.parse(rawReqs) : [];
    let danaConfig = rawDana ? JSON.parse(rawDana) : { ...LOCAL_INITIAL_DANA };

    if (!rawItems || !rawDana) {
        saveLocalState(items, requests, danaConfig);
    }
    return { items, requests, danaConfig };
}

function saveLocalState(items, requests, danaConfig) {
    const keys = window.HIPORT_CONFIG.STORAGE_KEYS;
    localStorage.setItem(keys.ITEMS, JSON.stringify(items));
    localStorage.setItem(keys.REQUESTS, JSON.stringify(requests));
    localStorage.setItem(keys.DANA, JSON.stringify(danaConfig));
}

function generateLocalBookingCode(existingRequests) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    do {
        let suffix = '';
        for (let i = 0; i < 5; i++) {
            suffix += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        code = `HIMA-${suffix}`;
    } while (existingRequests.some(r => r.bookingCode === code));
    return code;
}

window.HiPortAPI = {
    isConfigured: isBackendConfigured,

    // --- PUBLIC USER ENDPOINTS ---
    async getPublicCatalog() {
        if (isBackendConfigured()) {
            return await callAppsScript('getPublicCatalog');
        }
        const state = loadLocalState();
        const itemsWithEstimate = state.items.map(item => {
            if (item.availableStock > 0) return item;
            const activeReqs = state.requests
                .filter(r => r.itemId === item.id && ['Disetujui - Siap Diambil', 'Sedang Dipinjam', 'Menunggu Verifikasi Pengembalian'].includes(r.status))
                .sort((a, b) => a.endDate.localeCompare(b.endDate));
            return {
                ...item,
                estimatedAvailableDate: activeReqs.length > 0
                    ? formatDateIndo(activeReqs[0].endDate)
                    : (item.estimatedAvailableDate || 'Segera setelah pengembalian')
            };
        });
        return { ok: true, mode: 'local', items: itemsWithEstimate, danaConfig: state.danaConfig };
    },

    async submitBooking(payload) {
        if (isBackendConfigured()) {
            return await callAppsScript('submitBooking', payload);
        }
        const state = loadLocalState();
        const item = state.items.find(i => i.id === payload.itemId);
        if (!item || item.availableStock < payload.quantity) {
            throw new Error('Stok barang tidak mencukupi.');
        }

        const bookingCode = generateLocalBookingCode(state.requests);
        const durationDays = calculateDurationDays(payload.startDate, payload.endDate);
        const totalCost = payload.quantity * durationDays * item.pricePerDay;

        const newReq = {
            bookingCode,
            itemId: item.id,
            itemName: item.name,
            itemImage: item.image,
            borrowerName: payload.borrowerName,
            whatsapp: payload.whatsapp,
            organization: payload.organization,
            quantity: payload.quantity,
            startDate: payload.startDate,
            endDate: payload.endDate,
            durationDays,
            pricePerDay: item.pricePerDay,
            finePerDay: item.finePerDay,
            totalCost,
            suratName: payload.suratName,
            suratType: payload.suratType,
            suratData: payload.suratData,
            paymentProofData: payload.paymentProofData || null,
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

        state.requests.unshift(newReq);
        saveLocalState(state.items, state.requests, state.danaConfig);
        return { ok: true, mode: 'local', bookingCode, request: newReq };
    },

    async trackBooking(bookingCode, whatsapp) {
        if (isBackendConfigured()) {
            return await callAppsScript('trackBooking', { bookingCode, whatsapp });
        }
        const state = loadLocalState();
        const codeUpper = bookingCode.trim().toUpperCase();
        const waClean = whatsapp.trim().replace(/\D/g, '');
        const matched = state.requests.find(r =>
            r.bookingCode.toUpperCase() === codeUpper &&
            r.whatsapp.replace(/\D/g, '') === waClean
        );
        return { ok: true, mode: 'local', request: matched || null, danaConfig: state.danaConfig };
    },

    async uploadBeforePhoto(payload) {
        if (isBackendConfigured()) {
            return await callAppsScript('uploadBeforePhoto', payload);
        }
        const state = loadLocalState();
        const req = state.requests.find(r => r.bookingCode === payload.bookingCode);
        if (!req) throw new Error('Data peminjaman tidak ditemukan.');
        req.beforePhoto = payload.beforePhotoData;
        req.beforeNote = payload.beforeNote || 'Kondisi awal lengkap dan baik.';
        req.status = 'Sedang Dipinjam';
        req.adminNote = 'Barang telah diterima dengan dokumentasi Foto Before.';
        saveLocalState(state.items, state.requests, state.danaConfig);
        return { ok: true, mode: 'local', request: req };
    },

    async submitReturnAfter(payload) {
        if (isBackendConfigured()) {
            return await callAppsScript('submitReturnAfter', payload);
        }
        const state = loadLocalState();
        const req = state.requests.find(r => r.bookingCode === payload.bookingCode);
        if (!req) throw new Error('Data peminjaman tidak ditemukan.');
        req.afterPhoto = payload.afterPhotoData;
        req.afterNote = payload.afterNote;
        if (payload.fineProofData) {
            req.fineProofData = payload.fineProofData;
            req.fineAmountPaid = payload.fineAmountPaid || 0;
        }
        req.status = 'Menunggu Verifikasi Pengembalian';
        saveLocalState(state.items, state.requests, state.danaConfig);
        return { ok: true, mode: 'local', request: req };
    },

    // --- ADMIN ENDPOINTS (WAJIB BACKEND SERVER-SIDE AUTH) ---
    async adminLogin(username, password) {
        if (!isBackendConfigured()) {
            throw new Error('Server Google Apps Script belum dihubungkan di js/config.js. Login pengurus dinonaktifkan demi keamanan.');
        }
        return await callAppsScript('adminLogin', { username, password });
    },

    async adminAction(action, token, payload = {}) {
        if (!isBackendConfigured()) {
            throw new Error('Server Google Apps Script belum dihubungkan di js/config.js.');
        }
        return await callAppsScript(action, { token, ...payload });
    }
};
