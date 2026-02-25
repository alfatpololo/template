# Deploy ke Vercel + Konek Directus yang Udah Live

Panduan singkat: integrasi project ini sama Directus yang sudah jalan, terus naik ke Vercel biar bisa diakses dan ambil data dari Directus.

---

## Pakai Ngrok — Dua Skenario

### A. Ngrok cuma buat **web** (Next.js) — buat testing aja

- Lu jalanin `npm run dev` (Next.js di PC) terus **ngrok-in port 3000**:  
  `ngrok http 3000`
- Visitor buka URL ngrok (mis. `https://abc123.ngrok.io`) → yang jalan tetep Next.js di PC lu.
- Fetch ke Directus jalan dari **PC lu** → ke `localhost:8055` atau `192.168.0.25:8055` → **gak perlu** Directus di-ngrok. Cocok buat ngetes: orang lain bisa liat web lu, data dari Directus lokal.

**Tapi:** pas web lu naik ke **Vercel**, server ada di cloud. Vercel **gak bisa** akses Directus yang masih di PC/lokal. Jadi buat production, harus pakai skenario B.

### B. Ngrok buat **Directus** — biar Vercel bisa akses

- Directus jalan di PC/server lu (port 8055).
- Lu **ngrok-in Directus**:  
  `ngrok http 8055`  
  → dapet URL publik, mis. `https://xyz789.ngrok-free.app`
- Di **.env.local** dan di **Vercel (Environment Variables)** set:  
  `NEXT_PUBLIC_DIRECTUS_URL=https://xyz789.ngrok-free.app`  
  (ganti dengan URL ngrok lu, tanpa trailing slash)
- Web di Vercel akan fetch ke URL itu → traffic lewat ngrok → masuk ke Directus di PC lu.

Jadi: **web live di Vercel, Directus tetap di PC lu, “keluar” lewat ngrok.**  
Catatan: PC/server tempat Directus jalan harus **nyala terus** dan **ngrok tetap jalan**. Kalau pakai ngrok gratis, URL bisa ganti tiap restart (kecuali pakai domain tetap / akun paid).

---

## 1. Pastikan Directus Bisa Diakses dari Internet

Aplikasi di Vercel jalan di server mereka. Jadi **Directus harus punya URL publik** (bukan IP lokal kayak `192.168.0.25`).

- **Kalau Directus masih di PC/server lokal:**  
  Expose pakai salah satu:
  - **Ngrok:** `ngrok http 8055` → dapat URL publik, dipakai di env.
  - **Domain + reverse proxy:** arahkan subdomain (mis. `cms.domainsaya.com`) ke server Directus.
  - **Hosting Directus:** pakai layanan yang kasih URL publik (DigitalOcean, Railway, Directus Cloud, dll).

- **Yang dipakai nanti:** URL yang bisa dibuka dari browser, contoh:
  - `https://cms.domainsaya.com`
  - `https://xxxx.ngrok.io`
  - `https://directus.myproject.com`

Tanpa URL publik, Vercel **gak bisa** fetch data ke Directus.

---

## 2. Static Token di Directus

Aplikasi Next.js butuh **token tetap** (static token) buat baca data. Di Directus **token ada di User**, bukan di menu "Access Tokens" atau "Access Policy".

1. Login ke **Directus** (admin).
2. Buka **User Directory** (sidebar: Users).
3. Pilih user (atau buat user baru: klik +, isi nama, **password dikosongkan** buat akun API).
4. Di halaman user, **scroll ke bawah** → field **Token** atau **Key** → copy nilainya (bisa UUID, mis. `8b358a0b-5424-4efb-bdac-7d08c7fdcefb`). Kalau ada tombol +, klik dulu buat generate.
5. Kasih **Role** ke user itu (role yang boleh baca **pages**, **blocks**, dan block items).
6. **Save**. Nilai Key/Token itu dipakai di env sebagai `NEXT_PUBLIC_DIRECTUS_TOKEN`.

---

## 3. Env di Komputer (development)

Di project ini:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_DIRECTUS_URL=https://URL-PUBLIK-DIRECTUS-KAMU
NEXT_PUBLIC_DIRECTUS_TOKEN=token_yang_tadi_dibuat
```

Ganti:
- `https://URL-PUBLIK-DIRECTUS-KAMU` → URL Directus yang publik (tanpa trailing slash).
- `token_yang_tadi_dibuat` → static token dari langkah 2.

Cek lokal: `npm run dev` → buka `/about` atau path yang ada di Directus, harusnya data ke-load.

---

## 4. Deploy ke Vercel

### 4.1 Push project ke Git

Kalau belum:

```bash
git init
git add .
git commit -m "Initial commit - Next + Directus CMS"
```

Push ke GitHub / GitLab / Bitbucket (repo **private** atau **public** terserah).

### 4.2 Import di Vercel

1. Login [vercel.com](https://vercel.com) → **Add New** → **Project**.
2. **Import** repo yang tadi di-push.
3. Framework: **Next.js** (auto-detect).
4. **Environment Variables** — tambah dua ini:

   | Name | Value |
   |------|--------|
   | `NEXT_PUBLIC_DIRECTUS_URL` | `https://URL-PUBLIK-DIRECTUS-KAMU` (persis sama kayak di .env.local) |
   | `NEXT_PUBLIC_DIRECTUS_TOKEN` | token static dari Directus |

   Apply ke **Production**, **Preview**, **Development** (atau minimal Production).

5. **Deploy**.

Setelah deploy selesai, Vercel kasih URL project (mis. `https://kopishop.vercel.app`). Di sana app bisa akses Directus karena env-nya sudah di-set.

---

## 5. CORS (kalau nanti ada error dari browser)

Fetch halaman CMS di project ini jalan **di server Next (Vercel)**, bukan di browser. Jadi biasanya **CORS gak perlu** diatur di Directus.

Kalau suatu saat ada request dari **browser** langsung ke Directus (mis. form atau script custom), dan kena CORS:

- Di Directus: **Settings** → **Security** (atau di env Directus) → tambah **CORS Allowed Origins**:
  - `https://kopishop.vercel.app`
  - `https://*.vercel.app` (kalau mau semua preview deployment)

Simpan. Untuk flow standar (fetch di server) langkah ini sering tidak perlu.

---

## 6. Checklist Cepat

- [ ] Directus punya **URL publik** (bukan IP lokal).
- [ ] **Static token** sudah dibuat dan role-nya boleh baca pages + blocks.
- [ ] `.env.local` isi `NEXT_PUBLIC_DIRECTUS_URL` dan `NEXT_PUBLIC_DIRECTUS_TOKEN`.
- [ ] Di **Vercel** → Project → **Settings** → **Environment Variables**: kedua env itu di-set.
- [ ] **Redeploy** setelah ubah env (supaya build pakai nilai terbaru).
- [ ] Di Directus sudah ada halaman dengan **permalink** (mis. `/`, `/about`, `/contact`) dan **status published**.

Kalau semua oke, buka URL Vercel (mis. `https://kopishop.vercel.app/about`) → konten dari Directus ke-load. Kalau mau home juga dari CMS, ikuti **NEXT_STEPS.md** (hapus/rename `app/page.tsx` biar `[[...slug]]` yang handle `/`).
