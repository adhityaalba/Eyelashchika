# Status Proyek — Eyelashchika

## Identitas dan scope
- **Nama usaha:** Eyelashchika (tampil di Instagram sebagai *Eyelash Chikaa*)
- **Slug & target folder:** `ClientFromMaps/eyelashchika/`
- **Kategori:** Salon kecantikan (Eyelash Extensions, Lash Care, & Nail Art)
- **Target pelanggan:** Pelanggan wanita di area Mojoroto, Kota/Kabupaten Kediri yang mencari pemasangan eyelash extension rapi dan perawatan nail art dengan reservasi praktis lewat WhatsApp.
- **Scope halaman:** Single-page landing page responsif dengan navigasi anchor (`#beranda`, `#layanan`, `#galeri`, `#tentang`, `#lokasi`), default Bahasa Indonesia (`ID`) + switcher `ID / EN` (`?lang=en`).
- **Hook & CTA utama:** Kenali siluet gaya bulu mata & pilihan nail art sebelum chat, lalu cek slot jadwal dan harga terbaru via WhatsApp (`Booking via WhatsApp` → `https://wa.me/6281236284365?text=...`).

## Materi dan fakta
- **Sumber & tanggal akses:**
  1. Logo resmi unggahan user (`chika-logo-original.png`), diakses 9 Desember 2026.
  2. Data profil Instagram `@eyelashchika` (`https://www.instagram.com/eyelashchika/`) dan Google Maps (`https://maps.app.goo.gl/rco2Zm4JeVw6ub7k8`) dari brief tangkapan layar user, diakses 9 Desember 2026.
  3. Pencarian web publik untuk entitas Eyelashchika Kediri, diakses 9 Desember 2026.
- **Fakta terverifikasi:**
  - Alamat: Griya Taman Asri, Jl. Mayor Bismo, Mojoroto, Kec. Mojoroto, Kabupaten Kediri, Jawa Timur
  - Plus Code Google Maps: `6245+22 Mojoroto, Kota Kediri, Jawa Timur`
  - Nomor WhatsApp Booking terkonfirmasi: `+62 812-3628-4365` (`6281236284365`)
  - Instagram: `@eyelashchika`
  - 10 layanan Eyelash Extensions: Natural Lash, Natural Lash Premium, Doll Lash, Cat Eyes, Messy Lash, W Lash, W Lash Tipis, W Lash Tebal, Anime Lash, Russian Lash
  - 2 layanan Perawatan Bulu Mata: Retouch Eyelash, Remove Eyelash
  - 10 layanan Nail Art & Care: Kuku Asli Polos, Full Design, Glitter Nails, Nail Art / Kaki, Kuku Palsu (Extension / Tips), Overlay, Accessories, Manicure, Pedicure, Remove Kuku
  - Snapshot rating Maps: `4,8` dari `42 ulasan` (ditampilkan jujur dengan catatan pembaruan berkala & link langsung ke Google Maps, tanpa kutipan testimoni buatan)
  - Catatan IG `"Max telat 30 mnt"`: ditampilkan sebagai pengingat sopan agar pelanggan mengonfirmasi aturan jadwal langsung saat chat.
- **Informasi belum diketahui / placeholder siap edit di `src/content/business.ts`:**
  - Daftar harga & estimasi durasi resmi tiap layanan (saat ini memakai label *"Hubungi kami untuk harga terbaru"*).
  - Rincian menu *Spa & Body Treatment* (disediakan di tab ke-4 dengan CTA tanya langsung via WhatsApp).
  - Jam operasional resmi (`BUSINESS_INFO.operatingHoursConfirmed = null`, siap diisi string jam buka kapan saja).
  - Foto hasil pengerjaan resmi milik salon (saat ini memakai 5 foto makro referensi gaya dengan label transparan *"Ilustrasi referensi gaya — siap diganti foto hasil resmi Eyelashchika"* dan tanpa wajah pelanggan).

## Persetujuan build
- **Tanggal persetujuan:** 9 Desember 2026
- **Kutipan persetujuan user:** *"Gas. gunakan mcp,skill,plugin untuk menghasilkan website yang bagus dan keren serta menarik ya, pastikan tidak terlihat dan terksesan generate ai... Beritahu saya jika sudah selesai. dan run local dev server untuk saya bisa check"*
- **Status izin Git:** Belum diminta / tidak ada aktivitas Git yang dijalankan.

## Desain dan implementasi
- **Art direction (`design-taste-frontend`):** Redesigned Hero menggunakan direction `name-as-monument` (seed `2105586568`) — meninggalkan pola split kiri-teks/kanan-grid — dipadukan dengan Three.js 3D WebGL Silk & Lash-Filament Canvas, Lenis Smooth Scroll, GSAP ScrollTrigger, dan Framer Motion.
- **Ide utama & "One Live Thing":**
  - *Ide:* Menyajikan 22 pilihan gaya bulu mata dan kuku layaknya katalog spesimen kecantikan di atas bidang warna pipih nude-blush dari sapuan cat air logo Chika — tanpa garis kotak tipis (`1px` borders), tanpa gradien, tanpa bayangan kartu generik, dan tanpa penomoran `01/02/03`.
  - *One Live Thing:* **Interactive Lash Silhouette Previewer** (`LashSilhouetteSvg.tsx`) — pengunjung dapat memilih 7 siluet bulu mata (*Natural, Doll, Cat Eyes, Messy, W Lash, Anime, Russian*) untuk melihat diagram arah lengkung & puncak helai secara langsung sebelum menekan tombol tanya slot WhatsApp spesifik gaya tersebut.
- **Palet brand (dari logo Chika Eyelash):**
  - Ground: `#FAF6F6` (Alabaster Rose-White)
  - Surface Silk: `#F2EAEB`
  - Surface Blush: `#F4E2E6`
  - Surface Petal: `#EBD4DA`
  - Ink: `#1D181A` (Soft Lash Black) | Soft Ink: `#574B4F`
  - Accent Rose: `#8F4251` (kontras tinggi untuk tombol CTA utama)
- **Tipografi & skala fluid (5 langkah):**
  - Self-hosted via `@fontsource-variable/cormorant-garamond` + `@fontsource-variable/plus-jakarta-sans` agar cepat dan tidak bergantung koneksi eksternal saat build.
  - Display H1 `clamp(2.35rem, 5.15vw, 4.75rem)` | Section H2 `clamp(1.8rem, 3.05vw, 2.75rem)` | Tile H3 `clamp(1.22rem, 1.75vw, 1.48rem)` | Body `clamp(1rem, 1.06vw, 1.08rem)` | Small `0.875rem`.
- **Motion map & fallback:**
  - Hero masked two-line rise (`850ms cubic-bezier(0.16, 1, 0.3, 1)`), image shutter reveal pada mozaik spesimen hero, sticky stage pada navigasi katalog desktop, hover scale halus pada foto spesimen, dan IntersectionObserver reveal sekali jalan.
  - Seluruh animasi menghormati `prefers-reduced-motion: reduce` dan memiliki fallback penuh tanpa JavaScript.
- **Stack & file utama:**
  - Next.js `16.5.1` (App Router, Turbopack), React `19.3.1`, TypeScript strict, Tailwind CSS `4.3.3`, `gsap` + `ScrollTrigger`, `lenis`, `three` (WebGL custom shader + 3D CatmullRom lash curves), `framer-motion`, package manager `npm`.
  - Data bisnis & kamus ID/EN: `src/content/business.ts`
  - Helper URL WhatsApp: `src/lib/whatsapp.ts`
  - Engine Motion & 3D: `src/components/motion/SmoothScrollProvider.tsx`, `HeroSilkCanvas.tsx`, `MagneticAction.tsx`, `MotionRevealInit.tsx`
  - Komponen utama: `src/components/sections/HeaderBar.tsx`, `HeroSection.tsx`, `ServicesSection.tsx`, `GallerySection.tsx`, `AboutSection.tsx`, `BookingAndReviewsSection.tsx`, `LocationAndFooterSection.tsx`, `src/components/ui/LashSilhouetteSvg.tsx`.

## Referensi inspirasi yang disetujui
- **Superdesign Library (`https://superdesign.dev/library` — Luxury / Editorial Studio Style, diakses via pencarian web 9 Des 2026):** Diadaptasi pada ritme spasi lapang dan kontras serif-sans editorial.
- **MotionSites (`https://motionsites.ai` — Beauty Studio & Perfume Studio, diakses via pencarian web 9 Des 2026):** Diadaptasi menjadi pengalaman lookbook interaktif dan sticky katalog layanan.
- **Tasteskill Studied Reference (`opl-madie`, One Page Love):** Diadaptasi pada prinsip memperlakukan menu layanan sebagai spesimen di atas ubin warna pipih berotasi.
- *Keterbatasan:* Chrome DevTools remote debugging tidak aktif pada Chrome host, namun inspeksi browser headless Chromium berhasil dijalankan penuh melalui `design-taste-frontend/scripts/inspect.mjs`.

## Aset dan kredit
- **Manifest aset:** `docs/asset-manifest.json` (logo asli user + 5 foto makro editorial yang digenerate lewat subagent `image-generator` / Gemini image model, disimpan di `assets/source/` dan `public/images/gallery/` dengan verifikasi SHA-256).
- **Higgsfield ledger (`docs/higgsfield-ledger.json`):** `0` kredit terpakai, `0` kredit reserved, sisa cap `15` kredit.
- **Cleanup Downloads:** Tidak ada file tertinggal di `~/Downloads` (output image-generator langsung diingest dari direktori sesi ke `assets/source/`).

## Verifikasi dan preview
- `lint.mjs` (anti-slop source scan): **LULUS (`0 FAIL, 0 WARN`)**
- `npx tsc --noEmit`: **LULUS (0 error)**
- `npm run lint` (ESLint): **LULUS (0 error, 0 warning)**
- `npm run build` (Next.js production static build): **LULUS**
- `inspect.mjs` (real headless browser render pada `1440px`, `768px`, dan `390px` + review screenshot visual): **LULUS (`0 FAIL`)**
- `graphify update`: **LULUS** (204 nodes, 330 edges diperbarui)
- **Local Dev Server aktif:** `http://localhost:3005`
- **Blocker sebelum publikasi final ke publik:** Mengganti 5 slot foto referensi gaya dengan foto hasil asli salon (bila pemilik sudah menyediakannya), serta mengonfirmasi jam buka harian, daftar harga, dan rincian *Spa & Body Treatment*.

## Handoff sesi berikut
- **Status:** `review` (website lokal selesai dibangun, diverifikasi, dan local dev server menyala di port `3005`).
- **Langkah mudah bagi pemilik / sesi berikut:** Edit `src/content/business.ts` untuk mengisi `operatingHoursConfirmed`, mengganti `priceLabel`, melengkapi rincian `Spa & Body Treatment`, atau mengganti foto di `public/images/gallery/`.

## Lanjutan lokal — 10 Desember 2026
- Mengikuti arahan user di screenshot: teks pemberitahuan slot referensi yang mengganggu di footer dihapus, copy galeri diringkas, dan ditambahkan CTA WhatsApp/Instagram dengan teks editorial yang bergerak mengikuti scroll. CTA tersedia dalam ID/EN dan tetap menghormati `prefers-reduced-motion`.
- User meminta lokal saja dan `npm run dev`; build produksi dan deploy tidak dijalankan.
- Server development berhasil dijalankan dengan `npm run dev -- --port 3005`; preview: `http://localhost:3005` (proses tetap berjalan pada sesi ini).
- Tidak menjalankan build, lint, TypeScript check, atau browser review pada sesi ini sesuai instruksi.
- Lanjutan: marquee editorial berada hanya di section CTA “Bicarakan gaya yang kamu inginkan” setelah galeri, dan bergerak horizontal mengikuti scroll. Tidak ada marquee di hero; gerak berhenti saat reduced motion aktif.
- Katalog layanan dirombak menjadi lookbook: foto editorial utama, kategori, nama layanan, tautan inquiry per layanan, serta satu CTA harga/jadwal per kategori. Uraian panjang di setiap kartu dihilangkan; katalog tetap bilingual dan seluruh pilihan layanan dipertahankan.
- Aset `eyelashchika-service-lookbook.jpg` dibuat melalui mcp-image (`gemini-3-pro-image`), 1856×2304, 3,318,100 byte. Asli disimpan di `assets/source/`, versi web di `public/images/`; SHA-256 keduanya cocok. Output Downloads yang persis dari job ini sudah dihapus oleh helper setelah penyalinan terverifikasi. Aset diberi label visual referensi, bukan foto dokumentasi salon.
- Preview visual katalog dilihat pada viewport 500px dan 1440×900px. Production build/lint/TypeScript checks tidak dijalankan.
- Perbaikan permintaan user: tiap tab katalog kini mengganti ke aset visualnya sendiri—eyelash extensions, lash care, nail art, dan spa mood reference. Keempat gambar baru dibuat lewat mcp-image (`gemini-3-pro-image`), 1856×2304; source dan web copy cocok SHA-256, dan empat output Downloads persis sudah dihapus via helper setelah verifikasi. Preview menunjukkan keempat tab mengarah ke file unik. Foto spa hanya mood reference; detail layanan tetap diminta langsung karena menu resmi belum terkonfirmasi.
- Katalog kini menjadi horizontal lookbook: di desktop panel dipin dan berpindah mengikuti page scroll, progress bar menunjukkan posisi, dan tab kategori melompat ke panel terkait. Di mobile, page scroll tetap vertikal dan panel berpindah melalui horizontal swipe dengan snap atau tab kategori; indikator progres ikut tersinkron. Keputusan ini menghindari pergeseran isi ke samping saat pengunjung membaca daftar yang panjang.
- Review visual manual dilakukan pada viewport desktop 1440×1000 dan mobile 390×844. Pengecekan browser memastikan semua 4 panel ter-render, tab Nails menggeser track ke panel ketiga, serta layout mobile tetap satu panel per layar. Build, lint, dan pemeriksaan TypeScript tidak dijalankan.
- Gambar Perawatan Bulu Mata diganti setelah ditemukan strip duplikat pada sisi kanan file hasil mcp-image sebelumnya. Foto pengganti diperiksa secara visual sebagai satu foto utuh; arsip source disimpan, web copy dioptimalkan, checksum dicatat di manifest, dan file unduhan persis dari job ini dihapus setelah salinan terverifikasi. Frame gambar kini mempertahankan rasio 4:5 tanpa batas tinggi yang sebelumnya membuat `object-cover` memangkas foto. Hasil desktop ditinjau ulang di browser.
- Marquee CTA kini bergerak horizontal secara langsung mengikuti progres page scroll dengan jarak dinamis dari overflow teks; sebelumnya rentangnya hanya sekitar 8% dari lebar kontainer sehingga tampak nyaris diam. Perubahan posisi teramati dari 0 ke sekitar −1.292 px saat section melintasi viewport. `prefers-reduced-motion` tetap menghentikan gerakan.
- Setelah evaluasi ulang UX mobile, page-scroll-driven translation pada katalog dihapus. Browser review pada viewport 390×844 memastikan pemilihan tab menggeser panel horizontal 780 px tanpa mengubah page scroll, dan swipe horizontal memperbarui kategori serta progress indicator. Scroll pin desktop tetap aktif; fallback reduced-motion tetap dapat digeser manual.
