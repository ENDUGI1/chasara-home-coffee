# Chasara Home & Coffee

Website UMKM untuk **Chasara Home** (guesthouse) & **Chasara Coffee** (coffee shop) yang
berada dalam satu lokasi di Balikpapan, Kalimantan Timur.

Dibangun dengan **React + Vite**, **Tailwind CSS v4**, **React Router**, **Lucide Icons**,
dan **Supabase** untuk menyimpan data reservasi.

---

## 🚀 Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka http://localhost:5173

Build produksi:

```bash
npm run build
npm run preview
```

---

## 🔑 Konfigurasi Supabase

Form reservasi tetap berfungsi (kirim ke WhatsApp) **walau Supabase belum dikonfigurasi**.
Untuk juga menyimpan booking ke database:

1. Buat project di [supabase.com](https://supabase.com).
2. Salin `.env.example` menjadi `.env`, lalu isi:

   ```env
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGci...
   ```

   (Dapatkan dari **Project Settings → API**.)

3. Jalankan SQL berikut di **SQL Editor** Supabase untuk membuat tabel
   `chasara_bookings` (cara cepat: jalankan saja file [`supabase/schema.sql`](supabase/schema.sql)):

   ```sql
   create table if not exists chasara_bookings (
     id uuid default gen_random_uuid() primary key,
     nama text not null,
     nomor_hp text not null,
     tipe_kamar text not null,
     check_in date not null,
     check_out date not null,
     jumlah_tamu integer not null,
     catatan text,
     estimasi_harga integer,
     status text default 'pending',
     created_at timestamp with time zone default now()
   );

   -- Aktifkan Row Level Security dan izinkan insert publik dari form.
   alter table chasara_bookings enable row level security;

   create policy "Allow public insert from booking form"
     on chasara_bookings for insert
     to public
     with check (true);
   ```

   > Tabel sengaja dinamai `chasara_bookings` agar tidak bentrok dengan tabel
   > project lain bila Supabase project-nya dipakai bersama.

   > Catatan: policy di atas hanya mengizinkan **insert** dari publik (untuk form),
   > bukan membaca data. Untuk melihat daftar booking, gunakan Supabase Dashboard
   > atau buat policy `select` khusus untuk admin yang terautentikasi.

4. Restart `npm run dev` agar variabel environment terbaca.

---

## ⚙️ Data & konten

Semua konten diambil dari file data — ubah di sana, bukan di komponen:

| Item | File |
| --- | --- |
| Alamat, kontak, jam, aturan, early/late check-in | `src/data/site.js` |
| Kamar & galeri | `src/data/rooms.js` |
| Menu Chasara Coffee (`signature`, `featured`) | `src/data/menu.js` |
| Navigasi | `src/data/navigation.js` |
| Foto | `public/images/` |

> Peta Google Maps memakai pencarian alamat (`Jl. Kampung Pinisi, Klandasan`). Ganti dengan pin presisi bila perlu.

**Desain "Lantai 3":** warna diambil dari rooftop Chasara: `laut`, `kaca` (railing), `kayu` (meja), `batu` (lantai), dan `lampu`. Judul memakai
**Krona One**, teks **Plus Jakarta Sans**. Token ada di `src/index.css` (`@theme`).

- **Gambar** selalu foto asli Chasara, tidak ada ilustrasi. Foto rooftop
  (`src/data/rooftop.js`) diambil dari video Instagram client
  dan diperjelas dengan AI; ganti dengan foto asli kalau sudah ada.
- **Galeri** disusun seperti lantai batu alam (`StonePaving`), **footer** memakai ukiran logo di
  railing kaca (`GlassBand`).

**Foto:** `public/images/` berisi WebP 1440px dan 720px (`-720`). Untuk foto baru, taruh JPEG/PNG asli
di `sumber/foto/` (foto berawalan `rooftop` tidak dipoles lagi, hanya diubah ukurannya) lalu jalankan (butuh `pip install pillow numpy`):

```bash
python scripts/polish_photos.py sumber/foto public/images
```

Skrip ini hanya merapikan warna, cahaya, noise, dan ketajaman; isi foto tidak diubah.

---

## 📦 Deploy ke Vercel

1. Push repo ini ke GitHub.
2. Import project di [vercel.com](https://vercel.com) (framework otomatis terdeteksi: Vite).
3. Tambahkan **Environment Variables** `VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY`.
4. Deploy.

---

## 🗂️ Struktur

```
src/
├── data/            # konten statis (site, rooms, rooftop, menu, navigation)
├── lib/             # fungsi murni: format, dates, whatsapp, cx, supabase client
├── services/        # bookingRepository (akses Supabase)
├── features/
│   ├── booking/     # validateBooking, bookingMessage (logika murni)
│   └── hours/       # clock, coffeeHours (jam WITA, status buka)
├── hooks/           # useBookingForm, useBookingSubmit, useWitaHour, useLockBodyScroll
├── components/
│   ├── ui/          # Button, Field, Photo, PhotoSplit, PhotoViewer, PageHeader, SectionHeading, ...
│   ├── layout/      # Navbar, Footer, GlassBand, ScrollToTop
│   ├── home/        # HomeHero, RoomFeature, RooftopFeature, StayInfo
│   ├── room/        # StonePaving, RoomDetails, FacilityList, StayPolicies, MonthlyStay, HouseRules
│   ├── coffee/      # MenuList, OpenStatus, RooftopRental
│   ├── booking/     # BookingForm, BookingSummary
│   └── shared/      # LocationCta
└── pages/           # Home, Kamar, Coffee, Reservasi, Kontak, NotFound
```

Prinsip: komponen hanya menampilkan; logika ada di hook/fungsi murni; akses database lewat
repository yang bisa diganti (`useBookingSubmit(repository)`).
