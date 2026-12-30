/**
 * ============================================================================
 * HiPort HIMATRONIKA-AI — Google Apps Script Backend (Google Drive + Sheets)
 * ============================================================================
 * Cara Penggunaan Singkat:
 * 1. Buka Google Sheets baru (atau script.google.com) -> Extensions -> Apps Script.
 * 2. Tempel seluruh isi file ini ke Code.gs, lalu simpan.
 * 3. Jalankan fungsi `setupDatabase` sekali saja (Run -> setupDatabase) dan
 *    berikan izin akses Google Drive & Google Sheets.
 * 4. (Disarankan) Ubah password admin default dengan menjalankan fungsi
 *    `changeAdminPassword` atau mengedit langsung di sheet `Pengurus`.
 * 5. Klik Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Salin URL Web App (/exec) ke `js/config.js` pada variabel `APPS_SCRIPT_URL`.
 */

const SHEET_NAMES = {
  ITEMS: 'Inventaris',
  REQUESTS: 'Peminjaman',
  SETTINGS: 'Pengaturan',
  ADMINS: 'Pengurus'
};

const PROP_KEYS = {
  SPREADSHEET_ID: 'HIPORT_SPREADSHEET_ID',
  DRIVE_FOLDER_ID: 'HIPORT_DRIVE_FOLDER_ID'
};

const TOKEN_TTL_SECONDS = 21600; // 6 jam

// ============================================================================
// 1. SETUP DATABASE & FOLDER GOOGLE DRIVE (JALANKAN SEKALI)
// ============================================================================
function setupDatabase() {
  const ss = getOrCreateSpreadsheet_();
  const rootFolder = getOrCreateRootFolder_();

  const itemHeaders = [
    'id', 'name', 'description', 'totalStock', 'availableStock',
    'pricePerDay', 'finePerDay', 'estimatedAvailableDate', 'image'
  ];
  const reqHeaders = [
    'bookingCode', 'createdAt', 'itemId', 'itemName', 'itemImage',
    'borrowerName', 'whatsapp', 'organization', 'quantity',
    'startDate', 'endDate', 'durationDays', 'pricePerDay', 'finePerDay', 'totalCost',
    'suratName', 'suratType', 'suratUrl', 'paymentProofUrl',
    'beforePhotoUrl', 'beforeNote', 'afterPhotoUrl', 'afterNote',
    'fineProofUrl', 'fineAmountPaid', 'status', 'adminNote'
  ];
  const settingHeaders = ['key', 'value'];
  const adminHeaders = ['username', 'passwordHash', 'displayName'];

  const itemSheet = ensureSheetWithHeaders_(ss, SHEET_NAMES.ITEMS, itemHeaders);
  ensureSheetWithHeaders_(ss, SHEET_NAMES.REQUESTS, reqHeaders);
  const settingSheet = ensureSheetWithHeaders_(ss, SHEET_NAMES.SETTINGS, settingHeaders);
  const adminSheet = ensureSheetWithHeaders_(ss, SHEET_NAMES.ADMINS, adminHeaders);

  if (itemSheet.getLastRow() <= 1) {
    seedInitialItems_(itemSheet);
  }
  if (settingSheet.getLastRow() <= 1) {
    seedInitialSettings_(settingSheet);
  }
  if (adminSheet.getLastRow() <= 1) {
    adminSheet.appendRow(['admin', sha256Hex_('hima2026'), 'Pengurus Logistik HIMATRONIKA-AI']);
  }

  Logger.log('Setup selesai!');
  Logger.log('Spreadsheet URL: ' + ss.getUrl());
  Logger.log('Root Drive Folder URL: ' + rootFolder.getUrl());
}

/**
 * Helper untuk mengganti password pengurus dari Editor Apps Script.
 * Ubah parameter di fungsi `updateDefaultAdminPassword` lalu klik Run.
 */
function updateDefaultAdminPassword() {
  setAdminPassword_('admin', 'GantiPasswordKuatDiSini2026');
}

function setAdminPassword_(username, newPassword) {
  const ss = getOrCreateSpreadsheet_();
  const sheet = ss.getSheetByName(SHEET_NAMES.ADMINS);
  const rows = readSheetObjects_(sheet);
  const idx = rows.findIndex(r => String(r.username).trim() === String(username).trim());
  const hash = sha256Hex_(newPassword);
  if (idx >= 0) {
    sheet.getRange(idx + 2, 2).setValue(hash);
  } else {
    sheet.appendRow([username, hash, 'Pengurus Logistik']);
  }
  Logger.log('Password pengurus "' + username + '" berhasil diperbarui (tersimpan sebagai hash SHA-256).');
}

// ============================================================================
// 2. HTTP ENTRYPOINTS (doGet & doPost)
// ============================================================================
function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) || 'ping';
    if (action === 'getPublicCatalog') {
      return jsonResponse_(handleGetPublicCatalog_());
    }
    return jsonResponse_({ ok: true, message: 'HiPort HIMATRONIKA-AI API aktif.' });
  } catch (err) {
    return jsonResponse_({ ok: false, message: err.message || String(err) });
  }
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || '{}';
    const data = JSON.parse(raw);
    const action = data.action;

    switch (action) {
      // --- PUBLIC USER ENDPOINTS ---
      case 'getPublicCatalog':
        return jsonResponse_(handleGetPublicCatalog_());
      case 'submitBooking':
        return jsonResponse_(handleSubmitBooking_(data));
      case 'trackBooking':
        return jsonResponse_(handleTrackBooking_(data));
      case 'uploadBeforePhoto':
        return jsonResponse_(handleUploadBeforePhoto_(data));
      case 'submitReturnAfter':
        return jsonResponse_(handleSubmitReturnAfter_(data));

      // --- ADMIN AUTH ---
      case 'adminLogin':
        return jsonResponse_(handleAdminLogin_(data));
      case 'adminLogout':
        return jsonResponse_(handleAdminLogout_(data));

      // --- PROTECTED ADMIN ENDPOINTS ---
      case 'adminGetDashboard':
        requireAdmin_(data.token);
        return jsonResponse_(handleAdminGetDashboard_());
      case 'adminApproveRequest':
        requireAdmin_(data.token);
        return jsonResponse_(handleAdminApproveRequest_(data));
      case 'adminRejectRequest':
        requireAdmin_(data.token);
        return jsonResponse_(handleAdminRejectRequest_(data));
      case 'adminConfirmReturn':
        requireAdmin_(data.token);
        return jsonResponse_(handleAdminConfirmReturn_(data));
      case 'adminMarkIssue':
        requireAdmin_(data.token);
        return jsonResponse_(handleAdminMarkIssue_(data));
      case 'adminSimulateLate':
        requireAdmin_(data.token);
        return jsonResponse_(handleAdminSimulateLate_(data));
      case 'adminSaveItem':
        requireAdmin_(data.token);
        return jsonResponse_(handleAdminSaveItem_(data));
      case 'adminDeleteItem':
        requireAdmin_(data.token);
        return jsonResponse_(handleAdminDeleteItem_(data));
      case 'adminSaveDana':
        requireAdmin_(data.token);
        return jsonResponse_(handleAdminSaveDana_(data));
      case 'adminResetData':
        requireAdmin_(data.token);
        return jsonResponse_(handleAdminResetData_());

      default:
        return jsonResponse_({ ok: false, message: 'Action tidak dikenali: ' + action });
    }
  } catch (err) {
    return jsonResponse_({ ok: false, message: err.message || String(err) });
  }
}

// ============================================================================
// 3. PUBLIC HANDLERS
// ============================================================================
function handleGetPublicCatalog_() {
  const ss = getOrCreateSpreadsheet_();
  const items = readItems_(ss);
  const requests = readRequests_(ss);
  const danaConfig = readDanaConfig_(ss);

  const itemsWithEstimate = items.map(item => {
    if (item.availableStock > 0) return item;
    const active = requests
      .filter(r =>
        r.itemId === item.id &&
        ['Disetujui - Siap Diambil', 'Sedang Dipinjam', 'Menunggu Verifikasi Pengembalian'].includes(r.status)
      )
      .sort((a, b) => String(a.endDate).localeCompare(String(b.endDate)));

    return Object.assign({}, item, {
      estimatedAvailableDate: active.length > 0
        ? formatDateIndo_(active[0].endDate)
        : (item.estimatedAvailableDate || 'Segera setelah pengembalian')
    });
  });

  return { ok: true, items: itemsWithEstimate, danaConfig: danaConfig };
}

function handleSubmitBooking_(data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = getOrCreateSpreadsheet_();
    const items = readItems_(ss);
    const requests = readRequests_(ss);
    const item = items.find(i => i.id === data.itemId);

    if (!item) throw new Error('Barang inventaris tidak ditemukan.');
    const qty = parseInt(data.quantity, 10) || 0;
    if (qty < 1 || qty > item.availableStock) {
      throw new Error('Stok "' + item.name + '" tidak mencukupi (' + item.availableStock + ' unit tersedia).');
    }
    if (!data.suratData) {
      throw new Error('Surat Permohonan Peminjaman wajib diunggah.');
    }

    const durationDays = calculateDurationDays_(data.startDate, data.endDate);
    const totalCost = qty * durationDays * item.pricePerDay;
    if (totalCost > 0 && !data.paymentProofData) {
      throw new Error('Bukti pembayaran DANA wajib diunggah untuk barang berbayar.');
    }

    const bookingCode = generateUniqueBookingCode_(requests);
    const bookingFolder = getOrCreateBookingFolder_(bookingCode);

    const suratUrl = saveDataUrlToDrive_(
      data.suratData,
      'Surat_' + bookingCode + '_' + sanitizeFileName_(data.suratName || 'permohonan'),
      bookingFolder
    );

    let paymentProofUrl = '';
    if (data.paymentProofData) {
      paymentProofUrl = saveDataUrlToDrive_(
        data.paymentProofData,
        'Bukti_DANA_' + bookingCode + '.jpg',
        bookingFolder
      );
    }

    const createdAt = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm');
    const record = {
      bookingCode: bookingCode,
      createdAt: createdAt,
      itemId: item.id,
      itemName: item.name,
      itemImage: item.image,
      borrowerName: String(data.borrowerName || '').trim(),
      whatsapp: String(data.whatsapp || '').trim(),
      organization: String(data.organization || '').trim(),
      quantity: qty,
      startDate: String(data.startDate || '').trim(),
      endDate: String(data.endDate || '').trim(),
      durationDays: durationDays,
      pricePerDay: item.pricePerDay,
      finePerDay: item.finePerDay,
      totalCost: totalCost,
      suratName: String(data.suratName || 'Surat_Permohonan'),
      suratType: String(data.suratType || ''),
      suratUrl: suratUrl,
      paymentProofUrl: paymentProofUrl,
      beforePhotoUrl: '',
      beforeNote: '',
      afterPhotoUrl: '',
      afterNote: '',
      fineProofUrl: '',
      fineAmountPaid: 0,
      status: 'Menunggu Persetujuan',
      adminNote: ''
    };

    appendRequestRow_(ss, record);
    return { ok: true, bookingCode: bookingCode, request: normalizeRequestForClient_(record) };
  } finally {
    lock.releaseLock();
  }
}

function handleTrackBooking_(data) {
  const ss = getOrCreateSpreadsheet_();
  const requests = readRequests_(ss);
  const danaConfig = readDanaConfig_(ss);

  const codeUpper = String(data.bookingCode || '').trim().toUpperCase();
  const waClean = String(data.whatsapp || '').replace(/\D/g, '');
  if (!codeUpper || !waClean) {
    return { ok: true, request: null, danaConfig: danaConfig };
  }

  const matched = requests.find(r =>
    String(r.bookingCode).toUpperCase() === codeUpper &&
    String(r.whatsapp).replace(/\D/g, '') === waClean
  );

  return {
    ok: true,
    request: matched ? normalizeRequestForClient_(matched) : null,
    danaConfig: danaConfig
  };
}

function handleUploadBeforePhoto_(data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = getOrCreateSpreadsheet_();
    const reqSheet = ss.getSheetByName(SHEET_NAMES.REQUESTS);
    const requests = readRequests_(ss);

    const codeUpper = String(data.bookingCode || '').trim().toUpperCase();
    const idx = requests.findIndex(r => String(r.bookingCode).toUpperCase() === codeUpper);
    if (idx === -1) throw new Error('Kode booking tidak ditemukan.');

    const req = requests[idx];
    // Otorisasi: hanya peminjam pemilik WA yang cocok ATAU pengurus dengan token valid
    const isAdmin = isTokenValid_(data.token);
    const waInput = String(data.whatsapp || '').replace(/\D/g, '');
    const waOwner = String(req.whatsapp || '').replace(/\D/g, '');
    if (!isAdmin && (!waInput || waInput !== waOwner)) {
      throw new Error('Verifikasi nomor WhatsApp atau sesi pengurus diperlukan.');
    }

    if (!data.beforePhotoData) {
      throw new Error('Foto Kondisi Awal (Before) wajib diunggah.');
    }

    const bookingFolder = getOrCreateBookingFolder_(req.bookingCode);
    const beforePhotoUrl = saveDataUrlToDrive_(
      data.beforePhotoData,
      'Foto_Before_' + req.bookingCode + '.jpg',
      bookingFolder
    );

    req.beforePhotoUrl = beforePhotoUrl;
    req.beforeNote = String(data.beforeNote || 'Kondisi awal lengkap dan baik.').trim();
    req.status = 'Sedang Dipinjam';
    req.adminNote = 'Barang telah diterima dengan dokumentasi Foto Before.';

    updateRequestRow_(reqSheet, idx + 2, req);
    return { ok: true, request: normalizeRequestForClient_(req) };
  } finally {
    lock.releaseLock();
  }
}

function handleSubmitReturnAfter_(data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = getOrCreateSpreadsheet_();
    const reqSheet = ss.getSheetByName(SHEET_NAMES.REQUESTS);
    const requests = readRequests_(ss);

    const codeUpper = String(data.bookingCode || '').trim().toUpperCase();
    const waInput = String(data.whatsapp || '').replace(/\D/g, '');
    const idx = requests.findIndex(r =>
      String(r.bookingCode).toUpperCase() === codeUpper &&
      String(r.whatsapp).replace(/\D/g, '') === waInput
    );
    if (idx === -1) throw new Error('Verifikasi Kode Booking & WhatsApp gagal.');

    if (!data.afterPhotoData) {
      throw new Error('Foto Kondisi Akhir (After) wajib diunggah.');
    }

    const req = requests[idx];
    const bookingFolder = getOrCreateBookingFolder_(req.bookingCode);
    const afterPhotoUrl = saveDataUrlToDrive_(
      data.afterPhotoData,
      'Foto_After_' + req.bookingCode + '.jpg',
      bookingFolder
    );

    let fineProofUrl = req.fineProofUrl || '';
    if (data.fineProofData) {
      fineProofUrl = saveDataUrlToDrive_(
        data.fineProofData,
        'Bukti_Denda_' + req.bookingCode + '.jpg',
        bookingFolder
      );
    }

    req.afterPhotoUrl = afterPhotoUrl;
    req.afterNote = String(data.afterNote || '').trim();
    req.fineProofUrl = fineProofUrl;
    if (data.fineAmountPaid) {
      req.fineAmountPaid = Number(data.fineAmountPaid) || 0;
    }
    req.status = 'Menunggu Verifikasi Pengembalian';

    updateRequestRow_(reqSheet, idx + 2, req);
    return { ok: true, request: normalizeRequestForClient_(req) };
  } finally {
    lock.releaseLock();
  }
}

// ============================================================================
// 4. ADMIN AUTH & PROTECTED HANDLERS
// ============================================================================
function handleAdminLogin_(data) {
  const username = String(data.username || '').trim();
  const password = String(data.password || '');
  if (!username || !password) {
    throw new Error('Username dan Password wajib diisi.');
  }

  const ss = getOrCreateSpreadsheet_();
  const adminSheet = ss.getSheetByName(SHEET_NAMES.ADMINS);
  const admins = readSheetObjects_(adminSheet);
  const matched = admins.find(a => String(a.username).trim() === username);

  if (!matched) {
    throw new Error('Username atau Password Pengurus salah.');
  }

  const stored = String(matched.passwordHash || '').trim();
  const inputHash = sha256Hex_(password);
  const valid = (stored === inputHash) || (stored === password);
  if (!valid) {
    throw new Error('Username atau Password Pengurus salah.');
  }

  const token = Utilities.getUuid();
  CacheService.getScriptCache().put('ADMIN_TOKEN_' + token, username, TOKEN_TTL_SECONDS);

  return {
    ok: true,
    token: token,
    adminName: matched.displayName || username
  };
}

function handleAdminLogout_(data) {
  if (data && data.token) {
    CacheService.getScriptCache().remove('ADMIN_TOKEN_' + data.token);
  }
  return { ok: true };
}

function isTokenValid_(token) {
  if (!token) return false;
  const cached = CacheService.getScriptCache().get('ADMIN_TOKEN_' + token);
  return Boolean(cached);
}

function requireAdmin_(token) {
  if (!isTokenValid_(token)) {
    throw new Error('Sesi pengurus tidak valid atau sudah berakhir. Silakan login ulang.');
  }
}

function handleAdminGetDashboard_() {
  const ss = getOrCreateSpreadsheet_();
  const items = readItems_(ss);
  const requests = readRequests_(ss).map(normalizeRequestForClient_);
  const danaConfig = readDanaConfig_(ss);
  return { ok: true, items: items, requests: requests, danaConfig: danaConfig };
}

function handleAdminApproveRequest_(data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = getOrCreateSpreadsheet_();
    const itemSheet = ss.getSheetByName(SHEET_NAMES.ITEMS);
    const reqSheet = ss.getSheetByName(SHEET_NAMES.REQUESTS);

    const items = readItems_(ss);
    const requests = readRequests_(ss);

    const reqIdx = requests.findIndex(r => r.bookingCode === data.bookingCode);
    if (reqIdx === -1) throw new Error('Data pengajuan tidak ditemukan.');
    const req = requests[reqIdx];

    const itemIdx = items.findIndex(i => i.id === req.itemId);
    if (itemIdx === -1) throw new Error('Barang inventaris tidak ditemukan.');
    const item = items[itemIdx];

    if (item.availableStock < req.quantity) {
      throw new Error('Stok "' + req.itemName + '" tidak mencukupi (' + item.availableStock + ' unit tersedia).');
    }

    item.availableStock -= req.quantity;
    req.status = 'Disetujui - Siap Diambil';
    req.adminNote = 'Permohonan disetujui. Silakan ambil barang dan unggah Foto Kondisi Awal (Before).';

    updateItemRow_(itemSheet, itemIdx + 2, item);
    updateRequestRow_(reqSheet, reqIdx + 2, req);

    return handleAdminGetDashboard_();
  } finally {
    lock.releaseLock();
  }
}

function handleAdminRejectRequest_(data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = getOrCreateSpreadsheet_();
    const reqSheet = ss.getSheetByName(SHEET_NAMES.REQUESTS);
    const requests = readRequests_(ss);

    const reqIdx = requests.findIndex(r => r.bookingCode === data.bookingCode);
    if (reqIdx === -1) throw new Error('Data pengajuan tidak ditemukan.');

    requests[reqIdx].status = 'Ditolak';
    requests[reqIdx].adminNote = String(data.reason || '').trim();
    updateRequestRow_(reqSheet, reqIdx + 2, requests[reqIdx]);

    return handleAdminGetDashboard_();
  } finally {
    lock.releaseLock();
  }
}

function handleAdminConfirmReturn_(data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = getOrCreateSpreadsheet_();
    const itemSheet = ss.getSheetByName(SHEET_NAMES.ITEMS);
    const reqSheet = ss.getSheetByName(SHEET_NAMES.REQUESTS);

    const items = readItems_(ss);
    const requests = readRequests_(ss);

    const reqIdx = requests.findIndex(r => r.bookingCode === data.bookingCode);
    if (reqIdx === -1) throw new Error('Data transaksi tidak ditemukan.');
    const req = requests[reqIdx];

    const itemIdx = items.findIndex(i => i.id === req.itemId);
    if (itemIdx !== -1) {
      items[itemIdx].availableStock = Math.min(items[itemIdx].totalStock, items[itemIdx].availableStock + req.quantity);
      updateItemRow_(itemSheet, itemIdx + 2, items[itemIdx]);
    }

    req.status = 'Selesai / Dikembalikan';
    req.adminNote = String(data.adminNote || '').trim() ||
      'Foto Before & After sesuai, barang lengkap dan dalam kondisi baik. Stok dikembalikan.';
    updateRequestRow_(reqSheet, reqIdx + 2, req);

    return handleAdminGetDashboard_();
  } finally {
    lock.releaseLock();
  }
}

function handleAdminMarkIssue_(data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = getOrCreateSpreadsheet_();
    const reqSheet = ss.getSheetByName(SHEET_NAMES.REQUESTS);
    const requests = readRequests_(ss);

    const reqIdx = requests.findIndex(r => r.bookingCode === data.bookingCode);
    if (reqIdx === -1) throw new Error('Data transaksi tidak ditemukan.');

    const note = String(data.adminNote || '').trim();
    if (!note) throw new Error('Catatan kerusakan wajib diisi.');

    requests[reqIdx].status = 'Ada Masalah Kerusakan';
    requests[reqIdx].adminNote = 'Ada Masalah Kerusakan / Kekurangan: ' + note;
    updateRequestRow_(reqSheet, reqIdx + 2, requests[reqIdx]);

    return handleAdminGetDashboard_();
  } finally {
    lock.releaseLock();
  }
}

function handleAdminSimulateLate_(data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = getOrCreateSpreadsheet_();
    const reqSheet = ss.getSheetByName(SHEET_NAMES.REQUESTS);
    const requests = readRequests_(ss);

    const reqIdx = requests.findIndex(r => r.bookingCode === data.bookingCode);
    if (reqIdx === -1) throw new Error('Data transaksi tidak ditemukan.');

    const daysOffset = parseInt(data.daysOffset, 10) || 2;
    const todayStr = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
    const curEnd = String(requests[reqIdx].endDate);
    const baseStr = curEnd > todayStr ? todayStr : curEnd;
    const base = new Date(baseStr + 'T00:00:00');
    base.setDate(base.getDate() - daysOffset);
    requests[reqIdx].endDate = Utilities.formatDate(base, Session.getScriptTimeZone(), 'yyyy-MM-dd');

    updateRequestRow_(reqSheet, reqIdx + 2, requests[reqIdx]);
    return handleAdminGetDashboard_();
  } finally {
    lock.releaseLock();
  }
}

function handleAdminSaveItem_(data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = getOrCreateSpreadsheet_();
    const itemSheet = ss.getSheetByName(SHEET_NAMES.ITEMS);
    const items = readItems_(ss);

    const editId = String(data.editId || '').trim();
    const code = String(data.id || '').trim().toUpperCase();
    const name = String(data.name || '').trim();
    const description = String(data.description || '').trim();
    const totalStock = parseInt(data.totalStock, 10) || 1;
    const pricePerDay = parseInt(data.pricePerDay, 10) || 0;
    const finePerDay = parseInt(data.finePerDay, 10) || 0;

    let imageUrl = String(data.image || '');
    if (imageUrl.startsWith('data:image/')) {
      const folder = getOrCreateSubFolder_(getOrCreateRootFolder_(), 'Inventaris_Foto');
      imageUrl = saveDataUrlToDrive_(imageUrl, 'Item_' + (editId || code) + '_' + Date.now() + '.jpg', folder);
    }

    if (editId) {
      const idx = items.findIndex(i => i.id === editId);
      if (idx === -1) throw new Error('Barang tidak ditemukan.');
      const borrowed = items[idx].totalStock - items[idx].availableStock;
      if (totalStock < borrowed) {
        throw new Error('Total stok tidak boleh kurang dari unit yang sedang dipinjam (' + borrowed + ' unit).');
      }
      items[idx] = {
        id: items[idx].id,
        name: name,
        description: description,
        totalStock: totalStock,
        availableStock: totalStock - borrowed,
        pricePerDay: pricePerDay,
        finePerDay: finePerDay,
        estimatedAvailableDate: items[idx].estimatedAvailableDate || '',
        image: imageUrl || items[idx].image
      };
      updateItemRow_(itemSheet, idx + 2, items[idx]);
    } else {
      if (items.some(i => i.id.toUpperCase() === code)) {
        throw new Error('Kode inventaris "' + code + '" sudah terdaftar.');
      }
      const newItem = {
        id: code,
        name: name,
        description: description,
        totalStock: totalStock,
        availableStock: totalStock,
        pricePerDay: pricePerDay,
        finePerDay: finePerDay,
        estimatedAvailableDate: '',
        image: imageUrl
      };
      appendItemRow_(itemSheet, newItem);
    }

    return handleAdminGetDashboard_();
  } finally {
    lock.releaseLock();
  }
}

function handleAdminDeleteItem_(data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = getOrCreateSpreadsheet_();
    const itemSheet = ss.getSheetByName(SHEET_NAMES.ITEMS);
    const items = readItems_(ss);
    const requests = readRequests_(ss);

    const idx = items.findIndex(i => i.id === data.itemId);
    if (idx === -1) throw new Error('Barang tidak ditemukan.');

    const activeUse = requests.some(r =>
      r.itemId === data.itemId &&
      ['Disetujui - Siap Diambil', 'Sedang Dipinjam', 'Menunggu Verifikasi Pengembalian'].includes(r.status)
    );
    if (activeUse) {
      throw new Error('Barang sedang dalam peminjaman aktif dan tidak dapat dihapus.');
    }

    itemSheet.deleteRow(idx + 2);
    return handleAdminGetDashboard_();
  } finally {
    lock.releaseLock();
  }
}

function handleAdminSaveDana_(data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = getOrCreateSpreadsheet_();
    const sheet = ss.getSheetByName(SHEET_NAMES.SETTINGS);
    upsertSetting_(sheet, 'dana_number', String(data.number || '').trim());
    upsertSetting_(sheet, 'dana_name', String(data.name || '').trim());
    return handleAdminGetDashboard_();
  } finally {
    lock.releaseLock();
  }
}

function handleAdminResetData_() {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = getOrCreateSpreadsheet_();
    const itemSheet = ss.getSheetByName(SHEET_NAMES.ITEMS);
    const reqSheet = ss.getSheetByName(SHEET_NAMES.REQUESTS);
    const settingSheet = ss.getSheetByName(SHEET_NAMES.SETTINGS);

    if (itemSheet.getLastRow() > 1) {
      itemSheet.deleteRows(2, itemSheet.getLastRow() - 1);
    }
    if (reqSheet.getLastRow() > 1) {
      reqSheet.deleteRows(2, reqSheet.getLastRow() - 1);
    }
    if (settingSheet.getLastRow() > 1) {
      settingSheet.deleteRows(2, settingSheet.getLastRow() - 1);
    }

    seedInitialItems_(itemSheet);
    seedInitialSettings_(settingSheet);
    return handleAdminGetDashboard_();
  } finally {
    lock.releaseLock();
  }
}

// ============================================================================
// 5. GOOGLE DRIVE & SPREADSHEET HELPERS
// ============================================================================
function getOrCreateSpreadsheet_() {
  const props = PropertiesService.getScriptProperties();
  const savedId = props.getProperty(PROP_KEYS.SPREADSHEET_ID);
  if (savedId) {
    try {
      return SpreadsheetApp.openById(savedId);
    } catch (e) {}
  }

  let ss = null;
  try {
    ss = SpreadsheetApp.getActiveSpreadsheet();
  } catch (e) {}

  if (!ss) {
    ss = SpreadsheetApp.create('HiPort HIMATRONIKA-AI Database');
  }
  props.setProperty(PROP_KEYS.SPREADSHEET_ID, ss.getId());
  return ss;
}

function getOrCreateRootFolder_() {
  const props = PropertiesService.getScriptProperties();
  const savedId = props.getProperty(PROP_KEYS.DRIVE_FOLDER_ID);
  if (savedId) {
    try {
      const f = DriveApp.getFolderById(savedId);
      f.getName();
      return f;
    } catch (e) {}
  }

  const folderName = 'HiPort_HIMATRONIKA_AI_Files';
  const iter = DriveApp.getFoldersByName(folderName);
  const folder = iter.hasNext() ? iter.next() : DriveApp.createFolder(folderName);
  props.setProperty(PROP_KEYS.DRIVE_FOLDER_ID, folder.getId());
  return folder;
}

function getOrCreateSubFolder_(parentFolder, name) {
  const iter = parentFolder.getFoldersByName(name);
  return iter.hasNext() ? iter.next() : parentFolder.createFolder(name);
}

function getOrCreateBookingFolder_(bookingCode) {
  return getOrCreateSubFolder_(getOrCreateRootFolder_(), bookingCode);
}

function saveDataUrlToDrive_(dataUrl, fileName, folder) {
  if (!dataUrl || typeof dataUrl !== 'string') return '';
  if (!dataUrl.startsWith('data:')) return dataUrl;

  const parts = dataUrl.split(',');
  if (parts.length < 2) return '';

  const mimeMatch = parts[0].match(/^data:([^;]+);base64/i);
  const mimeType = mimeMatch ? mimeMatch[1] : 'application/octet-stream';
  const bytes = Utilities.base64Decode(parts[1]);
  const blob = Utilities.newBlob(bytes, mimeType, fileName);

  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return 'https://drive.google.com/file/d/' + file.getId() + '/view';
}

function ensureSheetWithHeaders_(ss, sheetName, headers) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function readSheetObjects_(sheet) {
  const lastRow = sheet.getLastRow();
  const lastCol = sheet.getLastColumn();
  if (lastRow <= 1 || lastCol === 0) return [];

  const values = sheet.getRange(1, 1, lastRow, lastCol).getValues();
  const headers = values[0];
  const tz = Session.getScriptTimeZone();

  return values.slice(1).map(row => {
    const obj = {};
    headers.forEach((h, i) => {
      let val = row[i];
      if (val instanceof Date) {
        val = Utilities.formatDate(val, tz, 'yyyy-MM-dd');
      }
      obj[h] = val;
    });
    return obj;
  });
}

function readItems_(ss) {
  const sheet = ss.getSheetByName(SHEET_NAMES.ITEMS);
  return readSheetObjects_(sheet).map(row => ({
    id: String(row.id || ''),
    name: String(row.name || ''),
    description: String(row.description || ''),
    totalStock: Number(row.totalStock || 0),
    availableStock: Number(row.availableStock || 0),
    pricePerDay: Number(row.pricePerDay || 0),
    finePerDay: Number(row.finePerDay || 0),
    estimatedAvailableDate: String(row.estimatedAvailableDate || ''),
    image: String(row.image || '')
  }));
}

function readRequests_(ss) {
  const sheet = ss.getSheetByName(SHEET_NAMES.REQUESTS);
  return readSheetObjects_(sheet).map(row => ({
    bookingCode: String(row.bookingCode || ''),
    createdAt: String(row.createdAt || ''),
    itemId: String(row.itemId || ''),
    itemName: String(row.itemName || ''),
    itemImage: String(row.itemImage || ''),
    borrowerName: String(row.borrowerName || ''),
    whatsapp: String(row.whatsapp || ''),
    organization: String(row.organization || ''),
    quantity: Number(row.quantity || 1),
    startDate: String(row.startDate || ''),
    endDate: String(row.endDate || ''),
    durationDays: Number(row.durationDays || 1),
    pricePerDay: Number(row.pricePerDay || 0),
    finePerDay: Number(row.finePerDay || 0),
    totalCost: Number(row.totalCost || 0),
    suratName: String(row.suratName || ''),
    suratType: String(row.suratType || ''),
    suratUrl: String(row.suratUrl || ''),
    paymentProofUrl: String(row.paymentProofUrl || ''),
    beforePhotoUrl: String(row.beforePhotoUrl || ''),
    beforeNote: String(row.beforeNote || ''),
    afterPhotoUrl: String(row.afterPhotoUrl || ''),
    afterNote: String(row.afterNote || ''),
    fineProofUrl: String(row.fineProofUrl || ''),
    fineAmountPaid: Number(row.fineAmountPaid || 0),
    status: String(row.status || ''),
    adminNote: String(row.adminNote || '')
  }));
}

function normalizeRequestForClient_(r) {
  return Object.assign({}, r, {
    suratData: r.suratUrl,
    paymentProofData: r.paymentProofUrl,
    beforePhoto: r.beforePhotoUrl,
    afterPhoto: r.afterPhotoUrl,
    fineProofData: r.fineProofUrl
  });
}

function itemToRow_(item) {
  return [
    item.id, item.name, item.description, item.totalStock, item.availableStock,
    item.pricePerDay, item.finePerDay, item.estimatedAvailableDate || '', item.image || ''
  ];
}

function requestToRow_(r) {
  return [
    r.bookingCode, r.createdAt, r.itemId, r.itemName, r.itemImage,
    r.borrowerName, r.whatsapp, r.organization, r.quantity,
    r.startDate, r.endDate, r.durationDays, r.pricePerDay, r.finePerDay, r.totalCost,
    r.suratName, r.suratType, r.suratUrl, r.paymentProofUrl,
    r.beforePhotoUrl, r.beforeNote, r.afterPhotoUrl, r.afterNote,
    r.fineProofUrl, r.fineAmountPaid, r.status, r.adminNote
  ];
}

function appendItemRow_(sheet, item) {
  const rowNum = sheet.getLastRow() + 1;
  const row = itemToRow_(item);
  sheet.getRange(rowNum, 1, 1, row.length).setValues([row]);
}

function updateItemRow_(sheet, rowNum, item) {
  const row = itemToRow_(item);
  sheet.getRange(rowNum, 1, 1, row.length).setValues([row]);
}

function appendRequestRow_(ss, req) {
  const sheet = ss.getSheetByName(SHEET_NAMES.REQUESTS);
  const rowNum = sheet.getLastRow() + 1;
  const row = requestToRow_(req);
  // Format kolom teks (whatsapp, startDate, endDate) agar angka 0 di depan & format YYYY-MM-DD tidak berubah
  sheet.getRange(rowNum, 7).setNumberFormat('@');
  sheet.getRange(rowNum, 10, 1, 2).setNumberFormat('@');
  sheet.getRange(rowNum, 1, 1, row.length).setValues([row]);
}

function updateRequestRow_(sheet, rowNum, req) {
  const row = requestToRow_(req);
  sheet.getRange(rowNum, 7).setNumberFormat('@');
  sheet.getRange(rowNum, 10, 1, 2).setNumberFormat('@');
  sheet.getRange(rowNum, 1, 1, row.length).setValues([row]);
}

function readDanaConfig_(ss) {
  const sheet = ss.getSheetByName(SHEET_NAMES.SETTINGS);
  const rows = readSheetObjects_(sheet);
  const map = {};
  rows.forEach(r => { map[String(r.key)] = String(r.value || ''); });
  return {
    number: map.dana_number || '0812-3456-7890',
    name: map.dana_name || 'Bendahara Logistik Himatronika-AI'
  };
}

function upsertSetting_(sheet, key, value) {
  const rows = readSheetObjects_(sheet);
  const idx = rows.findIndex(r => String(r.key) === key);
  if (idx >= 0) {
    sheet.getRange(idx + 2, 2).setNumberFormat('@').setValue(value);
  } else {
    const rowNum = sheet.getLastRow() + 1;
    sheet.getRange(rowNum, 1, 1, 2).setNumberFormat('@').setValues([[key, value]]);
  }
}

function seedInitialSettings_(sheet) {
  upsertSetting_(sheet, 'dana_number', '0812-3456-7890');
  upsertSetting_(sheet, 'dana_name', 'Bendahara Logistik Himatronika-AI');
}

function seedInitialItems_(sheet) {
  const defaults = [
    {
      id: 'INV-001',
      name: 'Handy Talky (HT) Baofeng UV-5R',
      description: 'Unit HT UHF/VHF, baterai lithium, antena standar, charger dock, dan clip sabuk.',
      totalStock: 8,
      availableStock: 5,
      pricePerDay: 15000,
      finePerDay: 10000,
      estimatedAvailableDate: '',
      image: ''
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
      image: ''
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
      image: ''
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
      image: ''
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
      image: ''
    }
  ];
  defaults.forEach(item => appendItemRow_(sheet, item));
}

// ============================================================================
// 6. UTILITY FUNCTIONS
// ============================================================================
function calculateDurationDays_(startStr, endStr) {
  if (!startStr || !endStr) return 1;
  const start = new Date(startStr + 'T00:00:00');
  const end = new Date(endStr + 'T00:00:00');
  const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  return diff < 1 ? 1 : diff;
}

function formatDateIndo_(dateStr) {
  if (!dateStr) return '-';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const parts = dateStr.split('-');
  return parseInt(parts[2], 10) + ' ' + months[parseInt(parts[1], 10) - 1] + ' ' + parts[0];
}

function generateUniqueBookingCode_(existingRequests) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  do {
    let suffix = '';
    for (let i = 0; i < 5; i++) {
      suffix += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    code = 'HIMA-' + suffix;
  } while (existingRequests.some(r => String(r.bookingCode) === code));
  return code;
}

function sanitizeFileName_(name) {
  return String(name || 'file').replace(/[^a-zA-Z0-9._-]/g, '_');
}

function sha256Hex_(input) {
  const rawHash = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(input), Utilities.Charset.UTF_8);
  return rawHash.map(b => {
    const v = b < 0 ? b + 256 : b;
    return (v < 16 ? '0' : '') + v.toString(16);
  }).join('');
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
