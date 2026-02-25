# Konekin Project Ini ke Directus yang Udah Live (IP)

Directus lu udah jalan di server (akses pake IP). Ini langkah biar **web di sini** ambil konten dari sana — jadi lu bikin halaman/blok di Directus, tampil di project ini (web builder).

---

## 1. URL Directus

Yang dipakai: **persis URL yang lu pake buat buka Directus di browser.**

Contoh:
- `http://192.168.0.25:8055`  (IP lokal / LAN)
- `http://203.0.113.50:8055`  (IP publik server)
- `https://cms.domainsaya.com` (kalau udah pakai domain)

**Jangan** ada slash di belakang: pakai `http://192.168.0.25:8055` bukan `http://192.168.0.25:8055/`.

---

## 2. Token dari Directus (Static Token)

Di Directus **gak ada menu "Access Tokens"**. Token-nya ada di **User** — satu token per user.

1. Buka Directus (lewat IP tadi) → login admin.
2. Buka **User Directory** (sidebar: ikon orang / "Users").
3. Pilih **user** yang mau dipake buat API (bisa user admin lu, atau **buat user baru** khusus API):
   - Klik **+** buat user baru: isi First Name (mis. `Kopishop Web`), **Password kosongkan** biar gak bisa login lewat UI.
   - Atau buka user yang udah ada.
4. Di halaman user itu, **scroll ke bawah** sampai ketemu field **Token** atau **Key** (tergantung versi Directus).
5. Di field itu, kalau ada tombol **+** → klik buat generate. Nilai yang muncul (bisa UUID kayak `8b358a0b-5424-4efb-bdac-7d08c7fdcefb`) **copy** ke tempat aman. Kalau udah ada Key/Token-nya, copy aja.
6. Kasih **Role** ke user itu: role yang boleh baca **pages**, **blocks**, dan relasi/items yang dipake.
7. Klik **Save** biar aktif.
8. Nilai **Key/Token** itu dipake di `.env.local` sebagai `NEXT_PUBLIC_DIRECTUS_TOKEN`.

**Catatan:** Di beberapa versi Directus field-nya namanya **Key** (bukan Token); tetap dipake sama buat auth API.

---

## 3. Set di Project Ini

Di folder project (kopishop):

```bash
cp .env.example .env.local
```

Buka `.env.local`, isi:

```env
NEXT_PUBLIC_DIRECTUS_URL=http://IP_DIRECTUS:PORT
NEXT_PUBLIC_DIRECTUS_TOKEN=token_yang_tadi_dicopy
```

Ganti:
- `http://IP_DIRECTUS:PORT` → URL Directus lu (mis. `http://192.168.0.25:8055`).
- `token_yang_tadi_dicopy` → token dari langkah 2.

Simpan, lalu jalanin:

```bash
npm run dev
```

Buka di browser:
- `http://localhost:3000` → home (static).
- `http://localhost:3000/about` atau path lain yang lu bikin di Directus → konten dari Directus.

Kalau halaman kosong / 404: cek di Directus ada **Page** dengan **permalink** yang sesuai (e.g. `/about`) dan **status: published**.

---

## 4. Soal IP

- **IP lokal (192.168.x.x, 10.x.x.x):**  
  Cuma bisa diakses dari **satu jaringan** (PC/server yang satu network sama Directus).  
  Jadi **jalan** kalau lu develop di laptop yang satu WiFi/server yang sama.  
  **Gak jalan** dari **Vercel** (server di cloud gak bisa akses IP lokal).

- **IP publik (server VPS/datacenter):**  
  Bisa dipakai dari mana aja.  
  Di **.env.local** dan di **Vercel** (Environment Variables) isi URL yang sama (mis. `http://203.0.113.50:8055`).  
  Pastikan firewall server buka port Directus (8055) untuk internet kalau mau akses dari Vercel.

- **Directus lokal, web mau naik Vercel:**  
  Perlu Directus bisa diakses dari internet (domain, IP publik, atau tunnel kayak ngrok). Lihat **DEPLOY-VERCEL-DIRECTUS.md**.

---

## 5. Struktur di Directus (biar “web builder” jalan)

Agar halaman yang lu bikin di Directus keluar di web ini:

- **Collection `pages`**  
  Field: `title`, `permalink` (e.g. `/`, `/about`, `/contact`), `status` (published/draft), `seo` (opsional), relasi ke **blocks**.
- **Blocks**  
  Relasi many-to-any (atau sejenis) ke block types: `block_hero`, `block_richtext`, `block_gallery`, `block_pricing`, `block_posts`, `block_form`.  
  Tiap block punya **collection** (tipe) dan **item** (data: headline, image, dll).

Detail struktur (field name, type) bisa disamain sama yang di **lib/cms/types.ts** dan **lib/cms/fetchers.ts**. Kalau schema Directus lu beda (nama collection/field), nanti bisa disesuain di kode (fetchers + types).

---

## Checklist

- [ ] Directus udah jalan, lu bisa buka lewat browser (IP atau domain).
- [ ] Static token udah dibuat, token-nya di-copy.
- [ ] `.env.local` isi `NEXT_PUBLIC_DIRECTUS_URL` dan `NEXT_PUBLIC_DIRECTUS_TOKEN`.
- [ ] `npm run dev` → buka path yang ada di Directus (e.g. `/about`) → konten ke-load dari Directus.
- [ ] (Kalau mau deploy Vercel) Directus bisa diakses dari internet; env yang sama di-set di Vercel.

Abis itu, **web yang lu bikin di Directus** (pages + blocks) bakal tampil di project ini.
