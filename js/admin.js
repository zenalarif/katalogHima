/**
 * Logika Dashboard Pengurus / Admin HiPort HIMATRONIKA-AI
 * Terproteksi autentikasi server-side (Google Apps Script).
 */

let adminItems = [];
let adminRequests = [];
let adminDanaConfig = { number: '0812-3456-7890', name: 'Bendahara Logistik Himatronika-AI' };
let currentAdminTab = 'antrean';
let tempAdminImageData = '';
let tempFotoBeforeData = null;

function getAdminToken() {
    return sessionStorage.getItem(window.HIPORT_CONFIG.STORAGE_KEYS.ADMIN_TOKEN) || '';
}

function getAdminUserLabel() {
    return sessionStorage.getItem(window.HIPORT_CONFIG.STORAGE_KEYS.ADMIN_USER) || 'Pengurus';
}

function setAdminSession(token, adminName) {
    sessionStorage.setItem(window.HIPORT_CONFIG.STORAGE_KEYS.ADMIN_TOKEN, token);
    sessionStorage.setItem(window.HIPORT_CONFIG.STORAGE_KEYS.ADMIN_USER, adminName || 'Pengurus');
}

function clearAdminSession() {
    sessionStorage.removeItem(window.HIPORT_CONFIG.STORAGE_KEYS.ADMIN_TOKEN);
    sessionStorage.removeItem(window.HIPORT_CONFIG.STORAGE_KEYS.ADMIN_USER);
}

function showLoginView() {
    document.getElementById('admin-login-view').classList.remove('hidden');
    document.getElementById('admin-dashboard-view').classList.add('hidden');
    document.getElementById('btn-admin-logout').classList.add('hidden');
    document.getElementById('admin-user-pill').classList.add('hidden');

    const setupWarning = document.getElementById('admin-setup-warning');
    const loginBtn = document.getElementById('btn-login-submit');
    if (!window.HiPortAPI.isConfigured()) {
        setupWarning.classList.remove('hidden');
        loginBtn.disabled = true;
        loginBtn.classList.add('opacity-50', 'cursor-not-allowed');
    } else {
        setupWarning.classList.add('hidden');
        loginBtn.disabled = false;
        loginBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    }
    lucide.createIcons();
}

function showDashboardView() {
    document.getElementById('admin-login-view').classList.add('hidden');
    document.getElementById('admin-dashboard-view').classList.remove('hidden');
    document.getElementById('btn-admin-logout').classList.remove('hidden');
    const pill = document.getElementById('admin-user-pill');
    pill.textContent = getAdminUserLabel();
    pill.classList.remove('hidden');
}

async function handleAdminLogin(e) {
    e.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    const btn = document.getElementById('btn-login-submit');
    const orig = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span>Memverifikasi...</span>';

    try {
        const res = await window.HiPortAPI.adminLogin(username, password);
        setAdminSession(res.token, res.adminName || username);
        showDashboardView();
        await loadAdminDashboard();
        showToast('Berhasil masuk ke Dashboard Pengurus HiPort!');
    } catch (err) {
        showToast(err.message, 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = orig;
        lucide.createIcons({ root: btn });
    }
}

async function handleLogoutAdmin() {
    const token = getAdminToken();
    try {
        if (token && window.HiPortAPI.isConfigured()) {
            await window.HiPortAPI.adminAction('adminLogout', token);
        }
    } catch (e) {}
    clearAdminSession();
    adminItems = [];
    adminRequests = [];
    document.getElementById('form-admin-login').reset();
    showLoginView();
    showToast('Anda telah keluar dari Dashboard Pengurus.', 'warning');
}

function applyDashboardData(res) {
    adminItems = res.items || [];
    adminRequests = res.requests || [];
    if (res.danaConfig) adminDanaConfig = res.danaConfig;
    renderAdminDashboard();
}

async function runProtectedAction(action, payload = {}) {
    const token = getAdminToken();
    if (!token) {
        showLoginView();
        throw new Error('Silakan login terlebih dahulu.');
    }
    try {
        const res = await window.HiPortAPI.adminAction(action, token, payload);
        applyDashboardData(res);
        return res;
    } catch (err) {
        if (/sesi|token|login/i.test(err.message)) {
            clearAdminSession();
            showLoginView();
        }
        throw err;
    }
}

async function loadAdminDashboard() {
    try {
        await runProtectedAction('adminGetDashboard');
        resetAdminItemForm();
    } catch (err) {
        showToast(err.message, 'error');
    }
}

function syncAdminCountersAndDana() {
    document.getElementById('setting-dana-number').value = adminDanaConfig.number || '';
    document.getElementById('setting-dana-name').value = adminDanaConfig.name || '';

    const availableUnits = adminItems.reduce((sum, i) => sum + Number(i.availableStock || 0), 0);
    const pendingCount = adminRequests.filter(r => r.status === 'Menunggu Persetujuan').length;
    const activeCount = adminRequests.filter(r => ['Disetujui - Siap Diambil', 'Sedang Dipinjam'].includes(r.status)).length;
    const returnVerifCount = adminRequests.filter(r => r.status === 'Menunggu Verifikasi Pengembalian').length;

    document.getElementById('stat-available-units').textContent = availableUnits;
    document.getElementById('stat-pending-count').textContent = pendingCount;
    document.getElementById('stat-active-count').textContent = activeCount;
    document.getElementById('stat-return-verif').textContent = returnVerifCount;

    document.getElementById('badge-tab-antrean').textContent = pendingCount;
    document.getElementById('badge-tab-aktif').textContent = returnVerifCount;
}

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
    syncAdminCountersAndDana();
    renderAdminPendingList();
    renderAdminActiveList();
    renderAdminItemsTable();
    lucide.createIcons();
}

function renderAdminPendingList() {
    const container = document.getElementById('admin-pending-list');
    const pending = adminRequests.filter(r => r.status === 'Menunggu Persetujuan');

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
        const item = adminItems.find(i => i.id === req.itemId);
        const avail = item ? item.availableStock : 0;
        const itemImg = req.itemImage ? resolveImageDisplayUrl(req.itemImage) : resolveItemImage({ id: req.itemId });

        return `
            <div class="border border-gray-200 hover:border-[#F45D22]/40 rounded-2xl p-4 sm:p-5 bg-white transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div class="space-y-3 flex-1">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="text-xs font-mono font-extrabold bg-[#1E1E1E] text-white px-2.5 py-0.5 rounded">${escapeHtml(req.bookingCode)}</span>
                        <span class="text-xs font-bold bg-[#FFF4EF] text-[#F45D22] px-2.5 py-0.5 rounded-full">Menunggu Persetujuan</span>
                        <span class="text-xs text-gray-400">• ${escapeHtml(req.createdAt)}</span>
                    </div>

                    <div class="flex items-center gap-3.5">
                        <img src="${itemImg}" alt="${escapeHtml(req.itemName)}" class="w-16 h-11 rounded-xl object-cover border border-gray-200 shrink-0">
                        <div>
                            <h4 class="text-base font-extrabold text-[#1E1E1E]">${escapeHtml(req.itemName)} — <span class="text-[#F45D22]">${req.quantity} Unit</span></h4>
                            <p class="text-xs text-gray-500">Sisa stok saat ini: <strong class="${avail >= req.quantity ? 'text-emerald-600' : 'text-rose-600'}">${avail} unit</strong></p>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                        <div>
                            <span class="text-gray-400 block">UKM / Organisasi</span>
                            <span class="font-extrabold text-[#1E1E1E]">${escapeHtml(req.organization)}</span>
                            <span class="text-gray-500 block">${escapeHtml(req.borrowerName)} (${escapeHtml(req.whatsapp)})</span>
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
                        <button type="button" onclick="openAdminDocViewer('${escapeHtml(req.bookingCode)}', 'surat')" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#FFF4EF] hover:bg-[#F45D22] text-[#F45D22] hover:text-white transition-colors">
                            <i data-lucide="file-text" class="w-3.5 h-3.5"></i>
                            <span>Preview Surat Permohonan</span>
                        </button>
                        ${(req.paymentProofUrl || req.paymentProofData) ? `
                            <button type="button" onclick="openAdminDocViewer('${escapeHtml(req.bookingCode)}', 'payment')" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-sky-50 hover:bg-dana-500 text-dana-700 hover:text-white border border-sky-200 transition-colors">
                                <i data-lucide="receipt" class="w-3.5 h-3.5"></i>
                                <span>Preview Bukti Bayar DANA</span>
                            </button>
                        ` : ''}
                    </div>
                </div>

                <div class="flex sm:flex-row lg:flex-col gap-2 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-gray-100">
                    <button type="button" onclick="approveRequest('${escapeHtml(req.bookingCode)}')" class="flex-1 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white">
                        <i data-lucide="check" class="w-4 h-4"></i>
                        <span>Setujui</span>
                    </button>
                    <button type="button" onclick="openTolakModal('${escapeHtml(req.bookingCode)}')" class="flex-1 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200">
                        <i data-lucide="x" class="w-4 h-4"></i>
                        <span>Tolak</span>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

async function approveRequest(bookingCode) {
    try {
        await runProtectedAction('adminApproveRequest', { bookingCode });
        showToast(`Pengajuan ${bookingCode} disetujui! Stok otomatis berkurang.`);
    } catch (err) {
        showToast(err.message, 'error');
    }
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

async function handleConfirmTolak(e) {
    e.preventDefault();
    const bookingCode = document.getElementById('tolak-booking-code').value;
    const reason = document.getElementById('tolak-alasan').value.trim();

    try {
        await runProtectedAction('adminRejectRequest', { bookingCode, reason });
        closeTolakModal();
        showToast(`Pengajuan ${bookingCode} ditolak.`, 'warning');
    } catch (err) {
        showToast(err.message, 'error');
    }
}

function renderAdminActiveList() {
    const container = document.getElementById('admin-active-list');
    const list = adminRequests.filter(r => r.status !== 'Menunggu Persetujuan');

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

        const hasBefore = Boolean(req.beforePhotoUrl || req.beforePhoto);
        const hasAfter = Boolean(req.afterPhotoUrl || req.afterPhoto);
        const hasPayment = Boolean(req.paymentProofUrl || req.paymentProofData);

        return `
            <div class="border ${req.status === 'Menunggu Verifikasi Pengembalian' ? 'border-purple-300 bg-purple-50/20' : overdue.isOverdue ? 'border-rose-300 bg-rose-50/20' : 'border-gray-200 bg-white'} rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div class="space-y-2 flex-1">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="text-xs font-mono font-extrabold bg-[#1E1E1E] text-white px-2.5 py-0.5 rounded">${escapeHtml(req.bookingCode)}</span>
                        <span class="text-xs font-bold px-3 py-0.5 rounded-full ${badgeCls}">${escapeHtml(req.status)}</span>
                        ${overdue.isOverdue ? `<span class="text-xs font-extrabold bg-rose-600 text-white px-2.5 py-0.5 rounded-full">Telat ${overdue.overdueDays} Hari • Denda ${formatRupiah(overdue.totalFine)}</span>` : ''}
                    </div>

                    <h4 class="text-sm sm:text-base font-extrabold text-[#1E1E1E]">
                        ${escapeHtml(req.itemName)} <span class="text-[#F45D22]">(${req.quantity} unit)</span> — <span>${escapeHtml(req.organization)}</span>
                    </h4>

                    <p class="text-xs text-gray-600">
                        Peminjam: <strong>${escapeHtml(req.borrowerName)}</strong> (${escapeHtml(req.whatsapp)}) • Jadwal: ${formatDateIndo(req.startDate)} s.d. <strong>${formatDateIndo(req.endDate)}</strong>
                    </p>

                    <div class="flex flex-wrap items-center gap-2 pt-1">
                        <button type="button" onclick="openAdminDocViewer('${escapeHtml(req.bookingCode)}', 'surat')" class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-gray-700">
                            <i data-lucide="file-text" class="w-3.5 h-3.5"></i> Surat
                        </button>
                        ${hasPayment ? `
                            <button type="button" onclick="openAdminDocViewer('${escapeHtml(req.bookingCode)}', 'payment')" class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 hover:bg-sky-100 text-dana-700 border border-sky-200">
                                <i data-lucide="receipt" class="w-3.5 h-3.5"></i> Bukti DANA
                            </button>
                        ` : ''}
                        ${hasBefore ? `
                            <button type="button" onclick="openAdminDocViewer('${escapeHtml(req.bookingCode)}', 'before')" class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#FFF4EF] hover:bg-[#F45D22] text-[#F45D22] hover:text-white transition-colors">
                                <i data-lucide="camera" class="w-3.5 h-3.5"></i> Foto Before
                            </button>
                        ` : ''}
                        ${hasAfter ? `
                            <button type="button" onclick="openAdminDocViewer('${escapeHtml(req.bookingCode)}', 'after')" class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white border border-purple-200 transition-colors">
                                <i data-lucide="camera" class="w-3.5 h-3.5"></i> Foto After
                            </button>
                        ` : ''}
                    </div>
                </div>

                <div class="flex flex-wrap sm:flex-nowrap lg:flex-col gap-2 shrink-0">
                    ${req.status === 'Disetujui - Siap Diambil' ? `
                        <button type="button" onclick="openAdminFotoBeforeModal('${escapeHtml(req.bookingCode)}')" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold bg-[#F45D22] hover:bg-[#DF4C14] text-white">
                            <i data-lucide="camera" class="w-4 h-4"></i>
                            <span>Serah Terima (Unggah Before)</span>
                        </button>
                    ` : ''}

                    ${req.status === 'Sedang Dipinjam' ? `
                        <button type="button" onclick="simulateLateDays('${escapeHtml(req.bookingCode)}', 2)" class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200">
                            <i data-lucide="fast-forward" class="w-3.5 h-3.5"></i>
                            <span>Simulasi Telat +2 Hari</span>
                        </button>
                    ` : ''}

                    ${req.status === 'Menunggu Verifikasi Pengembalian' ? `
                        <button type="button" onclick="openCompareModal('${escapeHtml(req.bookingCode)}')" class="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-xs">
                            <i data-lucide="columns-2" class="w-4 h-4"></i>
                            <span>Periksa Before vs After</span>
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
}

function openAdminFotoBeforeModal(bookingCode) {
    const req = adminRequests.find(r => r.bookingCode === bookingCode);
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

async function handleAdminSubmitFotoBefore(e) {
    e.preventDefault();
    const bookingCode = document.getElementById('before-booking-code').value;
    if (!tempFotoBeforeData) {
        showToast('Wajib mengunggah Foto Kondisi Awal (Before)!', 'error');
        return;
    }

    const btn = e.target.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span>Mengunggah ke Drive...</span>';

    try {
        await window.HiPortAPI.adminAction('uploadBeforePhoto', getAdminToken(), {
            bookingCode,
            beforePhotoData: tempFotoBeforeData,
            beforeNote: document.getElementById('before-note-input').value.trim()
        });
        await loadAdminDashboard();
        closeFotoBeforeModal();
        showToast('Foto Before tersimpan ke Drive! Status: Sedang Dipinjam.');
    } catch (err) {
        showToast(err.message, 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = orig;
        lucide.createIcons({ root: btn });
    }
}

async function simulateLateDays(bookingCode, daysOffset) {
    try {
        await runProtectedAction('adminSimulateLate', { bookingCode, daysOffset });
        showToast(`Simulasi: Tanggal kembali ${bookingCode} dimundurkan menjadi telat ${daysOffset} hari.`, 'warning');
    } catch (err) {
        showToast(err.message, 'error');
    }
}

function openCompareModal(bookingCode) {
    const req = adminRequests.find(r => r.bookingCode === bookingCode);
    if (!req) return;

    const overdue = calculateOverdueDetails(req);
    const beforeImg = resolveImageDisplayUrl(req.beforePhotoUrl || req.beforePhoto) || resolveItemImage({ id: req.itemId });
    const afterImg = resolveImageDisplayUrl(req.afterPhotoUrl || req.afterPhoto) || resolveItemImage({ id: req.itemId });

    document.getElementById('compare-booking-code').value = req.bookingCode;
    document.getElementById('compare-subtitle').textContent = `${req.bookingCode} • ${req.itemName} (${req.quantity} unit) — ${req.organization}`;
    document.getElementById('compare-img-before').src = beforeImg;
    document.getElementById('compare-note-before').textContent = req.beforeNote || 'Tidak ada catatan awal.';
    document.getElementById('compare-img-after').src = afterImg;
    document.getElementById('compare-note-after').textContent = req.afterNote || 'Tidak ada catatan pengembalian.';
    document.getElementById('compare-admin-note').value = '';

    const fineBox = document.getElementById('compare-fine-box');
    const hasFineProof = Boolean(req.fineProofUrl || req.fineProofData);
    if (overdue.isOverdue || hasFineProof) {
        fineBox.classList.remove('hidden');
        const fineNominal = req.fineAmountPaid || overdue.totalFine;
        document.getElementById('compare-fine-amount').textContent = formatRupiah(fineNominal);
        const btnFine = document.getElementById('btn-compare-view-fine');
        if (hasFineProof) {
            btnFine.classList.remove('hidden');
            btnFine.onclick = () => openAdminDocViewer(req.bookingCode, 'fine');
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

async function handleAdminConfirmReturn() {
    const bookingCode = document.getElementById('compare-booking-code').value;
    const adminNote = document.getElementById('compare-admin-note').value.trim();

    try {
        await runProtectedAction('adminConfirmReturn', { bookingCode, adminNote });
        closeCompareModal();
        showToast(`Pengembalian ${bookingCode} dikonfirmasi selesai! Stok dikembalikan.`);
    } catch (err) {
        showToast(err.message, 'error');
    }
}

async function handleAdminMarkIssue() {
    const bookingCode = document.getElementById('compare-booking-code').value;
    const adminNote = document.getElementById('compare-admin-note').value.trim();
    if (!adminNote) {
        showToast('Tuliskan keterangan kerusakan/masalah pada kolom catatan pengurus!', 'error');
        return;
    }

    try {
        await runProtectedAction('adminMarkIssue', { bookingCode, adminNote });
        closeCompareModal();
        showToast(`Transaksi ${bookingCode} ditandai Ada Masalah Kerusakan.`, 'warning');
    } catch (err) {
        showToast(err.message, 'error');
    }
}

function openAdminDocViewer(bookingCode, type) {
    const req = adminRequests.find(r => r.bookingCode === bookingCode);
    if (!req) return;
    renderDocViewerContent(req, type);
}

// ==========================================
// KELOLA INVENTARIS & AKUN DANA
// ==========================================
function resetAdminItemForm() {
    document.getElementById('form-admin-item').reset();
    document.getElementById('edit-item-id').value = '';
    document.getElementById('item-code').value = `INV-00${adminItems.length + 1}`;
    document.getElementById('item-code').readOnly = false;
    document.getElementById('form-item-heading').innerHTML = `<i data-lucide="plus-circle" class="w-5 h-5 text-[#F45D22]"></i><span>Tambah Barang Inventaris Baru</span>`;
    document.getElementById('btn-submit-item').innerHTML = `<i data-lucide="save" class="w-4 h-4"></i><span>Simpan ke Katalog</span>`;
    document.getElementById('btn-cancel-edit-item').classList.add('hidden');
    document.getElementById('admin-file-label').textContent = 'Pilih File Foto Barang';

    tempAdminImageData = '';
    document.getElementById('admin-item-preview').src = createEquipmentIllustration('ht');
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
        document.getElementById('admin-item-preview').src = resolveImageDisplayUrl(url);
    }
}

async function handleSaveAdminItem(e) {
    e.preventDefault();
    const editId = document.getElementById('edit-item-id').value;
    const id = document.getElementById('item-code').value.trim().toUpperCase();
    const name = document.getElementById('item-name').value.trim();
    const description = document.getElementById('item-desc').value.trim();
    const totalStock = parseInt(document.getElementById('item-stock').value, 10);
    const pricePerDay = parseInt(document.getElementById('item-price').value, 10) || 0;
    const finePerDay = parseInt(document.getElementById('item-fine').value, 10) || 0;

    const submitBtn = document.getElementById('btn-submit-item');
    const origBtnHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Menyimpan...</span>';

    try {
        await runProtectedAction('adminSaveItem', {
            editId,
            id,
            name,
            description,
            totalStock,
            pricePerDay,
            finePerDay,
            image: tempAdminImageData
        });
        resetAdminItemForm();
        showToast(editId ? `Barang "${name}" berhasil diperbarui!` : `Barang "${name}" berhasil ditambahkan!`);
    } catch (err) {
        showToast(err.message, 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origBtnHtml;
        lucide.createIcons({ root: submitBtn });
    }
}

function startEditAdminItem(itemId) {
    const item = adminItems.find(i => i.id === itemId);
    if (!item) return;

    document.getElementById('edit-item-id').value = item.id;
    document.getElementById('item-code').value = item.id;
    document.getElementById('item-code').readOnly = true;
    document.getElementById('item-name').value = item.name;
    document.getElementById('item-desc').value = item.description || '';
    document.getElementById('item-stock').value = item.totalStock;
    document.getElementById('item-price').value = item.pricePerDay;
    document.getElementById('item-fine').value = item.finePerDay;

    tempAdminImageData = item.image || '';
    document.getElementById('admin-item-preview').src = resolveItemImage(item);

    document.getElementById('form-item-heading').innerHTML = `<i data-lucide="edit-3" class="w-5 h-5 text-[#F45D22]"></i><span>Edit Barang: ${escapeHtml(item.name)}</span>`;
    document.getElementById('btn-submit-item').innerHTML = `<i data-lucide="check" class="w-4 h-4"></i><span>Simpan Perubahan</span>`;
    document.getElementById('btn-cancel-edit-item').classList.remove('hidden');

    document.getElementById('form-admin-item').scrollIntoView({ behavior: 'smooth', block: 'center' });
    lucide.createIcons();
}

async function deleteAdminItem(itemId) {
    const item = adminItems.find(i => i.id === itemId);
    if (!item) return;

    try {
        await runProtectedAction('adminDeleteItem', { itemId });
        showToast(`Barang "${item.name}" dihapus dari katalog.`, 'warning');
    } catch (err) {
        showToast(err.message, 'error');
    }
}

function renderAdminItemsTable() {
    const tbody = document.getElementById('admin-items-tbody');
    tbody.innerHTML = adminItems.map(item => `
        <tr class="hover:bg-gray-50/80 transition-colors">
            <td class="py-3.5 px-4">
                <div class="flex items-center gap-3">
                    <img src="${resolveItemImage(item)}" alt="${escapeHtml(item.name)}" class="w-14 h-9 rounded-lg object-cover border border-gray-200 shrink-0">
                    <div>
                        <span class="text-[11px] font-mono font-bold text-[#F45D22] block">${escapeHtml(item.id)}</span>
                        <span class="font-bold text-[#1E1E1E] block">${escapeHtml(item.name)}</span>
                        <span class="text-[11px] text-gray-500 line-clamp-1">${escapeHtml(item.description || '')}</span>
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
                    <button type="button" onclick="startEditAdminItem('${escapeHtml(item.id)}')" class="p-2 rounded-full bg-[#FFF4EF] hover:bg-[#F45D22] text-[#F45D22] hover:text-white transition-colors" title="Edit barang">
                        <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
                    </button>
                    <button type="button" onclick="deleteAdminItem('${escapeHtml(item.id)}')" class="p-2 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white transition-colors" title="Hapus barang">
                        <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

async function handleSaveDanaSettings(e) {
    e.preventDefault();
    const number = document.getElementById('setting-dana-number').value.trim();
    const name = document.getElementById('setting-dana-name').value.trim();

    try {
        await runProtectedAction('adminSaveDana', { number, name });
        showToast('Pengaturan akun DANA Himatronika-AI berhasil diperbarui!');
    } catch (err) {
        showToast(err.message, 'error');
    }
}

function openResetModal() {
    document.getElementById('modal-reset').classList.remove('hidden');
    lucide.createIcons({ root: document.getElementById('modal-reset') });
}

function closeResetModal() {
    document.getElementById('modal-reset').classList.add('hidden');
}

async function confirmResetData() {
    try {
        await runProtectedAction('adminResetData');
        closeResetModal();
        resetAdminItemForm();
        showToast('Data berhasil dikembalikan ke kondisi awal!');
    } catch (err) {
        showToast(err.message, 'error');
    }
}

window.addEventListener('DOMContentLoaded', () => {
    applyBrandLogo();
    const token = getAdminToken();
    if (token && window.HiPortAPI.isConfigured()) {
        showDashboardView();
        loadAdminDashboard();
    } else {
        clearAdminSession();
        showLoginView();
    }
    lucide.createIcons();
});
