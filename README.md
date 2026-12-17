# Spaceman Live Analyzer

Aplikasi web sederhana untuk menampilkan hasil terbaru Spaceman dari LynxMetrics.

## File
- `index.html` — antarmuka yang ramah untuk ponsel.
- `api/latest.js` — serverless proxy yang membaca API key dari environment variable.
- `vercel.json` — konfigurasi deployment Vercel.

## Deploy
1. Unggah seluruh isi folder ini ke repository GitHub.
2. Impor repository ke Vercel.
3. Di Vercel buka Project Settings → Environment Variables.
4. Tambahkan nama `LYNXMETRICS_API_KEY` dan isi dengan API key Spaceman Anda.
5. Deploy atau redeploy project.
6. Buka URL Vercel. Endpoint `/api/latest` akan mengambil data dari LynxMetrics.

API key wajib disimpan sebagai environment variable di hosting. Jangan menaruh key di `index.html`, kode JavaScript browser, atau repository publik.

## Catatan
Aplikasi ini menampilkan hasil terbaru dan statistik deskriptif dari data yang diterima selama halaman dibuka. Statistik tidak dapat memprediksi hasil acak berikutnya dan bukan jaminan kemenangan.
