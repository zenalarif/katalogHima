/**
 * Logika Portal User (Katalog & Lacak/Pengembalian) HiPort HIMATRONIKA-AI
 * Tidak memuat logika maupun kredensial Admin/Pengurus.
 */

let items = [];
let danaConfig = { number: '0812-3456-7890', name: 'Bendahara Logistik Himatronika-AI' };
let currentSection = 'katalog';
let activeTrackedRequest = null;

// Temporary file buffers
let tempSuratFile = null;
let tempBuktiAwalFile = null;
let tempFotoBeforeData = null;
let tempFotoAfterData = null;
let tempFineProofData = null;

function syncDanaUI() {
    const bannerNum = document.getElementById('banner-dana-number');
    const bannerName = document.getElementById('banner-dana-name');
    const modalNum = document.getElementById('modal-dana-number');
    const modalName = document.getElementById('modal-dana-name');
    const returnNum = document.getElementById('return-dana-number');
    const returnName = document.getElementById('return-dana-name');

    if (bannerNum) bannerNum.textContent = danaConfig.number;
    if (bannerName) bannerName.textContent = `a.n. ${danaConfig.name}`;
    if (modalNum) modalNum.textContent = danaConfig.number;
    if (modalName) modalName.textContent = `a.n. ${danaConfig.name}`;
    if (returnNum) returnNum.textContent = danaConfig.number;
    if (returnName) returnName.textContent = `a.n. ${danaConfig.name}`;
}

function copyDanaNumber() {
    copyTextToClipboard(danaConfig.number, `Nomor DANA ${danaConfig.number} berhasil disalin!`);
}

function updateUserNavUI() {
    const btnKatalog = document.getElementById('nav-btn-katalog');
    const btnLacak = document.getElementById('nav-btn-lacak');
    const activePill = 'rounded-full bg-[#F45D22] text-white font-semibold text-xs sm:text-sm px-5 py-2 shadow-xs transition-all';
    const inactivePill = 'rounded-full text-[#1E1E1E] hover:text-[#F45D22] hover:bg-[#FFF4EF] font-semibold text-xs sm:text-sm px-5 py-2 transition-all';

    btnKatalog.className = currentSection === 'katalog' ? activePill : inactivePill;
    btnLacak.className = currentSection === 'lacak' ? activePill : inactivePill;

    document.getElementById('section-katalog').classList.toggle('hidden', currentSection !== 'katalog');
    document.getElementById('section-lacak').classList.toggle('hidden', currentSection !== 'lacak');

    if (currentSection === 'katalog') renderKatalog();
    if (currentSection === 'lacak' && activeTrackedRequest) renderTrackedBooking(activeTrackedRequest);
    lucide.createIcons();
}

function navigateToPortal(tab) {
    currentSection = tab;
    updateUserNavUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function refreshCatalogData() {
    const grid = document.getElementById('katalog-grid');
    if (grid && items.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full py-12 text-center text-xs sm:text-sm text-gray-500">
                Memuat data inventaris terbaru...
            </div>
        `;
    }

    try {
        const res = await window.HiPortAPI.getPublicCatalog();
        items = res.items || [];
        if (res.danaConfig) danaConfig = res.danaConfig;
        syncDanaUI();
        renderKatalog();

        const syncBadge = document.getElementById('sync-status-badge');
        if (syncBadge) {
            if (window.HiPortAPI.isConfigured()) {
                syncBadge.textContent = 'Terhubung Google Drive & Sheets';
                syncBadge.className = 'inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full';
            } else {
                syncBadge.textContent = 'Mode Demo Lokal • Siap Dihubungkan ke Drive & Sheets';
                syncBadge.className = 'inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full';
            }
        }
    } catch (err) {
        showToast('Gagal memuat katalog: ' + err.message, 'error');
    }
}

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
        const estReturn = !isAvailable ? (item.estimatedAvailableDate || 'Segera setelah pengembalian') : '';
        const imgSrc = resolveItemImage(item);
        const fallbackImg = createEquipmentIllustration('ht');

        const stockBadgeHtml = isAvailable
            ? `<span class="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-emerald-500 text-white shadow-xs">
                Tersedia ${item.availableStock} dari ${item.totalStock} unit
               </span>`
            : `<span class="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full bg-[#1E1E1E]/90 text-white shadow-xs">
                Stok Habis • Estimasi tersedia: ${escapeHtml(estReturn)}
               </span>`;

        const priceLabel = item.pricePerDay > 0
            ? `${formatRupiah(item.pricePerDay)} / hari`
            : 'Gratis (Rp 0 / hari)';

        return `
            <article class="bg-white border border-gray-200/90 hover:border-[#F45D22]/50 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group">
                <div>
                    <div class="relative aspect-[16/10] w-full bg-[#FFF4EF] overflow-hidden border-b border-gray-100">
                        <img src="${imgSrc}" alt="${escapeHtml(item.name)}" onerror="this.src='${fallbackImg}'" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
                        <span class="absolute top-3 left-3 text-[11px] font-mono font-bold bg-white/95 text-[#1E1E1E] px-2.5 py-0.5 rounded-lg border border-gray-200 shadow-2xs">
                            ${escapeHtml(item.id)}
                        </span>
                        <div class="absolute bottom-3 left-3 right-3 flex flex-wrap">
                            ${stockBadgeHtml}
                        </div>
                    </div>

                    <div class="p-5 space-y-3">
                        <div>
                            <span class="text-xs font-bold text-[#F45D22]">Logistik • Himatronika-AI</span>
                            <h3 class="text-base sm:text-lg font-extrabold text-[#1E1E1E] mt-0.5 leading-snug group-hover:text-[#F45D22] transition-colors">
                                ${escapeHtml(item.name)}
                            </h3>
                            <p class="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                                ${escapeHtml(item.description || 'Inventaris resmi Himatronika-AI.')}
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

                <div class="px-5 py-3.5 bg-gray-50/80 border-t border-gray-100">
                    <button type="button" onclick="openPinjamModal('${escapeHtml(item.id)}')" ${!isAvailable ? 'disabled' : ''} class="w-full py-2.5 px-5 rounded-full text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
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
// MODAL PENGAJUAN PEMINJAMAN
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
    document.getElementById('modal-pinjam-img').src = resolveItemImage(item);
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

    syncDanaUI();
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
        if (!window.HiPortAPI.isConfigured() && file.size > 450000) {
            showToast('Mode demo lokal membatasi PDF maksimal 450 KB. Hubungkan Google Drive untuk file lebih besar.', 'warning');
        }
        const dataUrl = await readFileAsDataUrl(file);
        tempSuratFile = { name: file.name, type: file.type || 'application/pdf', data: dataUrl };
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

async function handleSubmitPengajuan(e) {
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

    const borrowerName = document.getElementById('pinjam-nama').value.trim();
    const whatsapp = document.getElementById('pinjam-wa').value.trim();
    const organization = document.getElementById('pinjam-org').value.trim();

    const submitBtn = document.querySelector('#form-pengajuan button[type="submit"]');
    const origHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Mengunggah &amp; Menyimpan...</span>';

    try {
        const res = await window.HiPortAPI.submitBooking({
            itemId: item.id,
            quantity: qty,
            startDate,
            endDate,
            borrowerName,
            whatsapp,
            organization,
            suratName: tempSuratFile.name,
            suratType: tempSuratFile.type,
            suratData: tempSuratFile.data,
            paymentProofData: tempBuktiAwalFile ? tempBuktiAwalFile.data : null
        });

        const bookingCode = res.bookingCode;
        closePinjamModal();
        await refreshCatalogData();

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
    } catch (err) {
        showToast('Gagal mengirim pengajuan: ' + err.message, 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origHtml;
        lucide.createIcons({ root: submitBtn });
    }
}

function copySuccessBookingCode() {
    const code = document.getElementById('success-booking-code').textContent;
    copyTextToClipboard(code, `Kode Booking ${code} berhasil disalin!`);
}

function closeBookingSuccessModal() {
    document.getElementById('modal-booking-success').classList.add('hidden');
}

// ==========================================
// HALAMAN LACAK & PENGEMBALIAN (USER)
// ==========================================
async function handleTrackBooking(e) {
    e.preventDefault();
    const codeInput = document.getElementById('track-code').value.trim().toUpperCase();
    const waInput = document.getElementById('track-wa').value.trim();

    const container = document.getElementById('tracking-result-container');
    container.innerHTML = `
        <div class="bg-white border border-gray-200 rounded-2xl p-8 text-center text-xs sm:text-sm text-gray-500">
            Memverifikasi kode booking &amp; WhatsApp...
        </div>
    `;

    try {
        const res = await window.HiPortAPI.trackBooking(codeInput, waInput);
        if (res.danaConfig) {
            danaConfig = res.danaConfig;
            syncDanaUI();
        }

        if (!res.request) {
            activeTrackedRequest = null;
            container.innerHTML = `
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
            lucide.createIcons({ root: container });
            return;
        }

        activeTrackedRequest = res.request;
        renderTrackedBooking(activeTrackedRequest);
    } catch (err) {
        showToast('Gagal melacak peminjaman: ' + err.message, 'error');
    }
}

function renderTrackedBooking(req) {
    const container = document.getElementById('tracking-result-container');
    if (!req) return;

    const overdue = calculateOverdueDetails(req);
    const beforeImgSrc = resolveImageDisplayUrl(req.beforePhotoUrl || req.beforePhoto);
    const afterImgSrc = resolveImageDisplayUrl(req.afterPhotoUrl || req.afterPhoto);
    const itemImgSrc = req.itemImage ? resolveImageDisplayUrl(req.itemImage) : resolveItemImage({ id: req.itemId });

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
                    <span class="font-mono font-extrabold text-base sm:text-lg text-[#FF8C42]">${escapeHtml(req.bookingCode)}</span>
                    <span class="text-xs font-bold px-3 py-0.5 rounded-full bg-white/15 text-white">${escapeHtml(req.status)}</span>
                </div>
                <span class="text-xs text-gray-300">Diajukan: ${escapeHtml(req.createdAt)}</span>
            </div>

            <div class="p-5 sm:p-6 space-y-6">
                ${stepperHtml}

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div class="lg:col-span-5 flex items-center gap-4 p-4 rounded-2xl bg-[#FFF4EF]/60 border border-[#F45D22]/20">
                        <img src="${itemImgSrc}" alt="${escapeHtml(req.itemName)}" class="w-24 aspect-[16/10] rounded-xl object-cover border border-gray-200 shrink-0">
                        <div class="space-y-1">
                            <span class="text-xs font-extrabold text-[#F45D22]">${req.quantity} Unit Dipinjam</span>
                            <h4 class="text-base font-extrabold text-[#1E1E1E] leading-snug">${escapeHtml(req.itemName)}</h4>
                            <p class="text-xs text-gray-600">Biaya Sewa: <strong>${req.totalCost > 0 ? formatRupiah(req.totalCost) : 'Gratis (Rp 0)'}</strong></p>
                        </div>
                    </div>

                    <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-gray-50 p-4 rounded-2xl border border-gray-200">
                        <div>
                            <span class="text-gray-400 block">UKM / Organisasi Peminjam</span>
                            <span class="font-extrabold text-[#1E1E1E] text-sm block mt-0.5">${escapeHtml(req.organization)}</span>
                        </div>
                        <div>
                            <span class="text-gray-400 block">Penanggung Jawab</span>
                            <span class="font-extrabold text-[#1E1E1E] text-sm block mt-0.5">${escapeHtml(req.borrowerName)}</span>
                            <span class="text-gray-500">WA: ${escapeHtml(req.whatsapp)}</span>
                        </div>
                        <div class="sm:col-span-2 pt-2 border-t border-gray-200 flex flex-wrap items-center justify-between gap-2">
                            <span>Jadwal: <strong>${formatDateIndo(req.startDate)}</strong> s.d. <strong>${formatDateIndo(req.endDate)}</strong> (${req.durationDays} Hari)</span>
                            <div class="flex items-center gap-2">
                                <button type="button" onclick="openUserDocViewer('surat')" class="font-bold text-[#F45D22] hover:underline">Lihat Surat</button>
                                ${(req.paymentProofUrl || req.paymentProofData) ? `<span>•</span><button type="button" onclick="openUserDocViewer('payment')" class="font-bold text-dana-600 hover:underline">Bukti DANA</button>` : ''}
                            </div>
                        </div>
                    </div>
                </div>

                ${(beforeImgSrc || afterImgSrc) ? `
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        ${beforeImgSrc ? `
                            <div class="p-4 rounded-2xl border border-[#F45D22]/30 bg-[#FFF4EF]/40 space-y-2">
                                <div class="flex items-center justify-between">
                                    <span class="text-xs font-extrabold text-[#F45D22] flex items-center gap-1.5">
                                        <i data-lucide="camera" class="w-4 h-4"></i> Foto Kondisi Awal (Before)
                                    </span>
                                    <button type="button" onclick="openUserDocViewer('before')" class="text-[11px] font-bold text-[#F45D22] hover:underline">Perbesar</button>
                                </div>
                                <img src="${beforeImgSrc}" alt="Foto Before" class="w-full h-44 object-contain bg-white rounded-xl border border-gray-200">
                                ${req.beforeNote ? `<p class="text-xs text-gray-600">${escapeHtml(req.beforeNote)}</p>` : ''}
                            </div>
                        ` : ''}
                        ${afterImgSrc ? `
                            <div class="p-4 rounded-2xl border border-purple-200 bg-purple-50/40 space-y-2">
                                <div class="flex items-center justify-between">
                                    <span class="text-xs font-extrabold text-purple-900 flex items-center gap-1.5">
                                        <i data-lucide="camera" class="w-4 h-4 text-purple-600"></i> Foto Kondisi Akhir (After)
                                    </span>
                                    <button type="button" onclick="openUserDocViewer('after')" class="text-[11px] font-bold text-purple-700 hover:underline">Perbesar</button>
                                </div>
                                <img src="${afterImgSrc}" alt="Foto After" class="w-full h-44 object-contain bg-white rounded-xl border border-gray-200">
                                ${req.afterNote ? `<p class="text-xs text-gray-600">${escapeHtml(req.afterNote)}</p>` : ''}
                            </div>
                        ` : ''}
                    </div>
                ` : ''}

                ${req.status === 'Disetujui - Siap Diambil' ? `
                    <div class="p-4 sm:p-5 rounded-2xl bg-[#FFF4EF] border border-[#F45D22]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div class="space-y-1">
                            <h5 class="text-sm font-extrabold text-[#1E1E1E]">Pengajuan Disetujui! Unggah Foto Kondisi Awal (Before)</h5>
                            <p class="text-xs text-gray-600">Saat menerima barang dari pengurus, unggah Foto Kondisi Awal (Before) untuk memulai masa peminjaman.</p>
                        </div>
                        <button type="button" onclick="openFotoBeforeModal()" class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-[#F45D22] hover:bg-[#DF4C14] text-white shrink-0">
                            <i data-lucide="camera" class="w-4 h-4"></i>
                            <span>Unggah Foto Before</span>
                        </button>
                    </div>
                ` : ''}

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
                        <button type="button" onclick="openReturnAfterModal()" class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold ${overdue.isOverdue ? 'bg-rose-600 hover:bg-rose-700' : 'bg-purple-600 hover:bg-purple-700'} text-white shrink-0">
                            <i data-lucide="package-check" class="w-4 h-4"></i>
                            <span>Ajukan Pengembalian</span>
                        </button>
                    </div>
                ` : ''}

                ${req.status === 'Menunggu Verifikasi Pengembalian' ? `
                    <div class="p-4 rounded-2xl bg-purple-50 border border-purple-200 text-xs sm:text-sm text-purple-950 flex items-center gap-3">
                        <i data-lucide="clock" class="w-5 h-5 text-purple-600 shrink-0"></i>
                        <span><strong>Menunggu Verifikasi Pengembalian:</strong> Pengurus sedang memeriksa kesesuaian Foto Before &amp; Foto After barang Anda.</span>
                    </div>
                ` : ''}

                ${req.adminNote ? `
                    <div class="p-3.5 rounded-xl text-xs border ${req.status === 'Ditolak' || req.status === 'Ada Masalah Kerusakan' ? 'bg-rose-50 border-rose-200 text-rose-800' : 'bg-gray-50 border-gray-200 text-gray-700'}">
                        <span class="font-extrabold block mb-0.5">Catatan Pengurus Logistik:</span>
                        <span>${escapeHtml(req.adminNote)}</span>
                    </div>
                ` : ''}
            </div>
        </div>
    `;

    lucide.createIcons({ root: container });
}

function openUserDocViewer(type) {
    if (!activeTrackedRequest) return;
    renderDocViewerContent(activeTrackedRequest, type);
}

// ==========================================
// MODAL FOTO BEFORE & FOTO AFTER (USER)
// ==========================================
function openFotoBeforeModal() {
    const req = activeTrackedRequest;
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

async function handleSubmitFotoBefore(e) {
    e.preventDefault();
    const req = activeTrackedRequest;
    if (!req) return;

    if (!tempFotoBeforeData) {
        showToast('Wajib mengunggah Foto Kondisi Awal (Before)!', 'error');
        return;
    }

    const btn = e.target.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span>Mengunggah...</span>';

    try {
        const res = await window.HiPortAPI.uploadBeforePhoto({
            bookingCode: req.bookingCode,
            whatsapp: req.whatsapp,
            beforePhotoData: tempFotoBeforeData,
            beforeNote: document.getElementById('before-note-input').value.trim()
        });
        activeTrackedRequest = res.request;
        closeFotoBeforeModal();
        renderTrackedBooking(activeTrackedRequest);
        showToast('Foto Before tersimpan! Status: Sedang Dipinjam.');
    } catch (err) {
        showToast('Gagal mengunggah Foto Before: ' + err.message, 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = orig;
        lucide.createIcons({ root: btn });
    }
}

function openReturnAfterModal() {
    const req = activeTrackedRequest;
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
        syncDanaUI();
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

async function handleSubmitReturnAfter(e) {
    e.preventDefault();
    const req = activeTrackedRequest;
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

    const btn = e.target.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span>Mengunggah...</span>';

    try {
        const res = await window.HiPortAPI.submitReturnAfter({
            bookingCode: req.bookingCode,
            whatsapp: req.whatsapp,
            afterPhotoData: tempFotoAfterData,
            afterNote: document.getElementById('return-condition-note').value.trim(),
            fineProofData: (overdue.isOverdue && overdue.totalFine > 0) ? tempFineProofData : null,
            fineAmountPaid: (overdue.isOverdue && overdue.totalFine > 0) ? overdue.totalFine : 0
        });
        activeTrackedRequest = res.request;
        closeReturnAfterModal();
        renderTrackedBooking(activeTrackedRequest);
        showToast('Pengajuan pengembalian & Foto After terkirim! Menunggu verifikasi pengurus.');
    } catch (err) {
        showToast('Gagal mengirim pengembalian: ' + err.message, 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = orig;
        lucide.createIcons({ root: btn });
    }
}

window.addEventListener('DOMContentLoaded', () => {
    syncDanaUI();
    updateUserNavUI();
    refreshCatalogData();
});
