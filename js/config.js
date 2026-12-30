/**
 * Konfigurasi Global HiPort HIMATRONIKA-AI
 *
 * Setelah men-deploy Google Apps Script (gas/Code.gs) sebagai Web App,
 * tempelkan URL Web App (/exec) pada APPS_SCRIPT_URL di bawah ini.
 */
window.HIPORT_CONFIG = {
    APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbxnFIFNtL2T8M-kkP_i4dfMfVsVpIHW2xg_Bx41QqbAxm0DCx7lQLa2X1Ic_M7LsYOjAg/exec',
    // Ganti ke file lokal (misal 'assets/logo-hima.png') atau URL gambar / link Google Drive
    LOGO_URL: 'assets/logo-hima.png',
    STORAGE_KEYS: {
        ITEMS: 'hiport_himatronika_items_v1',
        REQUESTS: 'hiport_himatronika_requests_v1',
        DANA: 'hiport_himatronika_dana_v1',
        ADMIN_TOKEN: 'hiport_himatronika_admin_token_v1',
        ADMIN_USER: 'hiport_himatronika_admin_user_v1'
    }
};
