# UI Design Anti-Patterns & Technical Pitfalls

**Panduan teknis hal-hal yang harus dihindari dalam desain UI VRAIS.**

Dokumen ini membedah secara teknis alasan kenapa desain generative AI seringkali "kepleset" dan menjadi _standard_ yang harus dihindari dalam pengembangan UI project ini.

---

## 1. Bento Grid & CSS Grid Overuse (Hindari "Grid Kaku")

**Masalah:**
Penggunaan berlebihan `grid-cols-12` atau `flex-wrap` standar yang menghasilkan layout kotak-kotak kaku.

**Penjelasan Teknis:**
AI (LLM) sangat mengandalkan framework utility-first seperti Tailwind CSS dan pola data dari dokumentasi library populer (Radix, Shadcn). AI menganggap pola Bento Grid sebagai "standar emas" karena banyaknya representasi dalam dataset pelatihannya, namun ini seringkali menghasilkan layout yang tidak memiliki hierarki visual yang unik.

**Bad Practice (Analogi):**
Seperti menggunakan template Excel untuk melukis. Semuanya masuk ke sel tertentu agar tidak error, tapi hasilnya kaku dan generik.

---

## 2. Inconsistency di SVG & Asset Path

**Masalah:**
`viewBox` tidak konsisten, `stroke-width` yang berbeda antar ikon, dan path yang berantakan.

**Penjelasan Teknis:**
AI tidak benar-benar "menggambar"; ia memprediksi urutan koordinat. Akibatnya, stroke-width antar ikon bisa tidak seragam (misal: 2px vs 1.5px) karena berasal dari dataset yang berbeda. AI tidak memiliki _Global Style Guide_ saat generate aset satu per satu.

**Bad Practice (Analogi):**
Seperti membangun Lego dengan mencampur set Star Wars dan Frozen. Sekilas oke, tapi ukuran dan detail "kancing" batanya tidak konsisten.

---

## 3. Over-reliance pada Design Tokens Standar

**Masalah:**
Menggunakan variabel warna dan tipografi yang terlalu umum (resiko rendah/statistical averaging). Contoh: Selalu menggunakan `#3b82f6` (Tailwind Blue-500) atau font Inter/Roboto/Open Sans.

**Penjelasan Teknis:**
AI diprogram untuk memberikan hasil yang paling _recognizable_ dan aman ("puncak kurva normal"). AI menghindari risiko estetika, sehingga jarang memilih kombinasi warna yang eksperimental namun bernilai seni tinggi.

**Bad Practice (Analogi):**
Seperti algoritma rekomendasi lagu yang hanya memutar lagu yang "mirip" dengan yang sudah disukai, tidak pernah memberikan genre baru yang eksperimental.

---

## 4. Spacing (Padding/Margin) & Box Model Issues

**Masalah:**
Inkonsistensi spacing, "halusinasi" angka grid (misal: `padding-left: 17px` tapi `padding-right: 20px`), tidak mengikuti _8-point grid system_.

**Penjelasan Teknis:**
AI tidak memiliki _spatial awareness_ (kesadaran ruang). Ia hanya mengolah teks/kode tanpa memahami ergonomi pengguna (bagaimana jempol melakukan scroll). AI menebak "jarak yang pantas" berdasarkan pola visual di latent space-nya, bukan pengukuran presisi.

**Bad Practice (Analogi):**
Seperti menyuruh orang yang tidak bisa masak untuk menakar garam pakai "perasaan". Kadang pas, kadang kacau.

---

## 5. Logical Flaws & UX Debt

**Masalah:**
_Ghost Buttons_, hierarki DOM yang salah (misal: `<a>` di dalam `<button>`), form tanpa `<label>` yang aksesibel. Menempatkan tombol destruktif ("Delete") bersebelahan dengan tombol konfirmasi ("Save") tanpa pengamanan.

**Penjelasan Teknis:**
AI fokus pada estetika visual tapi sering gagal dalam logika fungsional dan _user flow_. AI tidak memahami konteks perilaku pengguna.

**Bad Practice (Analogi):**
Seperti membuat mobil sport keren tapi setirnya ditaruh di bagasi. Secara visual terlihat kencang, tapi secara fungsi tidak bisa dikendarai.

---

**Kesimpulan:**
Dalam pengembangan UI VRAIS, hindari pola-pola di atas. Gunakan _spacing_ yang konsisten (sistem 4px/8px), validasi aksesibilitas dan struktur DOM, gunakan _design tokens_ yang dikurasi khusus untuk identitas brand (bukan default library), dan pastikan layout memiliki alur visual yang alami, bukan sekadar penataan grid yang kaku.Hindari juga penggunaan Emote dalam teks dan desain.
