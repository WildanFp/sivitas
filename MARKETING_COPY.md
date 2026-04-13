# MARKETING_COPY.md
> Platform: **MORA** — Learning & Academic Management System
> Generated from: Real codebase analysis (April 2026)
> Tech Stack: Next.js 16, React 19, TypeScript, Tailwind CSS v4, Radix UI, Axios, TanStack Query

---

## 1. Hero Section

### Headline Utama
> **Satu Platform. Semua Kebutuhan Akademikmu.**

### Subheadline
> MORA adalah ekosistem manajemen akademik terpadu yang menghubungkan mahasiswa, dosen, dan admin dalam satu sistem digital yang efisien, transparan, dan mudah digunakan — dari jadwal kuliah hingga sidang skripsi.

### CTA Button Text
- **Primary:** `Coba Demo Sekarang →`
- **Secondary:** `Pelajari Fitur`

---

## 2. Value Proposition

### Mengapa Memilih MORA?

| # | Ikon | Judul | Deskripsi |
|---|------|-------|-----------|
| 1 | 🎯 | **Semua Role, Satu Sistem** | Mahasiswa, Dosen, dan Admin memiliki portal tersendiri yang dipersonalisasi sesuai peran mereka — tidak perlu berpindah-pindah aplikasi. |
| 2 | ⚡ | **Proses Akademik End-to-End** | Dari KRS hingga Yudisium, dari pengajuan judul skripsi hingga monitoring bimbingan — semua alur akademik tersedia dalam satu platform. |
| 3 | 🤖 | **Didukung AI Generatif** | Asisten AI (**MORA AI Analysis**) siap membantu analisis dokumen akademik, merangkum penelitian, dan mengekstrak wawasan cerdas 24/7. |
| 4 | 🛡️ | **Keamanan Berbasis Peran** | Sistem autentikasi JWT dengan hak akses terpisah per role (mahasiswa, dosen, pegawai, admin) memastikan data institusi tetap aman. |

---

## 3. Fitur Unggulan (Feature Highlights)

### Fitur 1 — Dashboard Akademik Terpadu
**Deskripsi Marketing:** Pantau semua aktivitas akademik — nilai, kehadiran, jadwal, dan progress studi — dalam satu tampilan ringkas yang intuitif dan real-time.
**Benefit:** Tidak ada lagi informasi yang terlewat. Mahasiswa, dosen, dan admin masing-masing mendapat ringkasan yang relevan sesuai peran mereka.
**File Utama:** `src/app/dashboard/`, `src/features/dashboard/`, `src/features/dosen-dashboard/`

---

### Fitur 2 — Manajemen Tugas Akhir & Skripsi (End-to-End)
**Deskripsi Marketing:** Kelola seluruh perjalanan skripsi mahasiswa — dari pengajuan judul, bimbingan berkala, seminar usulan, seminar hasil, hingga penilaian akhir — dalam satu alur yang terstruktur dan transparan.
**Benefit:** Dosen dapat memonitor progress semua mahasiswa bimbingan sekaligus; mahasiswa tidak perlu khawatir kehilangan jejak konsultasi.
**File Utama:** `src/features/tugas-akhir/`, `src/features/dosen-monitoring-skripsi/`, `src/features/dosen-bimbingan/`, `src/features/kartu-konsultasi/`, `src/features/dosen-seminar-usulan/`, `src/features/dosen-seminar-hasil/`

---

### Fitur 3 — AI Analysis Assistant (Chatbot Akademik)
**Deskripsi Marketing:** Tanyakan apa saja seputar akademik kepada asisten AI MORA. Unggah dokumen penelitian, dan AI akan merangkum, menganalisis, serta mengekstrak poin penting secara instan.
**Benefit:** Mahasiswa hemat waktu dalam memahami materi penelitian; proses review dokumen menjadi lebih cepat dan akurat.
**File Utama:** `src/app/chatbot/`, `src/features/chatbot/components/` (ChatInput, ChatMessages, DocumentSidebar)

---

### Fitur 4 — Portal Layanan Kemahasiswaan Digital
**Deskripsi Marketing:** Ajukan beasiswa, permohonan UKT, surat keterangan masih kuliah, surat rekomendasi/delegasi, dan kredit poin kegiatan — semuanya secara online tanpa perlu antre di admin.
**Benefit:** Proses yang sebelumnya membutuhkan berhari-hari kini bisa diselesaikan dalam hitungan menit dari mana saja.
**File Utama:** `src/features/layanan-beasiswa/`, `src/features/layanan-ukt/`, `src/features/pengembalian-ukt/`, `src/features/keterangan-masih-kuliah/`, `src/features/surat-rekomendasi-delegasi/`, `src/features/kredit-poin-mahasiswa/`

---

### Fitur 5 — Sistem Penilaian Multi-Format
**Deskripsi Marketing:** Dosen dapat memberikan penilaian dalam berbagai format: penilaian individu, penilaian kelompok, pre-test/post-test, nilai praktikum, hingga nilai skripsi — semua dalam antarmuka yang mudah dan terorganisir.
**Benefit:** Proses input nilai menjadi lebih akurat, konsisten, dan dapat dipantau langsung oleh mahasiswa secara transparan.
**File Utama:** `src/features/dosen-penilaian/components/` (IndividualGradingForm, GroupGradingForm, PrePostTestForm, PraktikumTable), `src/features/dosen-nilai-skripsi/`

---

### Fitur 6 — Jadwal Interaktif dengan Kalender Visual
**Deskripsi Marketing:** Lihat dan kelola jadwal kuliah, jadwal ujian, jadwal praktikum, dan jadwal seminar dalam tampilan tabel atau kalender visual yang bisa diekspor — semua tersinkronisasi secara real-time.
**Benefit:** Tidak ada lagi konflik jadwal atau ketinggalan jadwal penting karena semua agenda akademik tersentralisasi di satu tempat.
**File Utama:** `src/features/dosen-jadwal/components/` (SchedulesCalendar, SchedulesTable, CalendarExport, TodayScheduleCard)

---

## 4. Social Proof Section

### Template Testimonial

**Variasi 1 — Perspektif Mahasiswa:**
> *"MORA membuat saya bisa memantau nilai, jadwal ujian, dan progress skripsi kapan saja. Proses pengajuan bimbingan yang dulu makan waktu kini cukup beberapa klik. Sangat membantu untuk perencanaan studi saya!"*
> — **Rina Kartika**, Mahasiswa Semester 6, Program Studi Teknik Informatika

**Variasi 2 — Perspektif Dosen:**
> *"Platform yang luar biasa. Saya bisa memantau progress semua mahasiswa bimbingan, input nilai, dan melihat jadwal mengajar hari ini hanya dari satu dashboard. Manajemen kelas sekarang jauh lebih efisien!"*
> — **Dr. Hamid Santoso**, Dosen & Pembimbing Skripsi

**Variasi 3 — Perspektif Administrasi/Admin:**
> *"Laporan statistik MORA — mulai dari data mahasiswa aktif, status tugas akhir, hingga pengajuan beasiswa — membantu kami mengambil keputusan lebih cepat dan akurat setiap semester."*
> — **Budi Prasetyo**, Staff Administrasi Akademik

### Placeholder Statistik (Realistis)
| Metrik | Nilai |
|--------|-------|
| Mahasiswa Aktif | **1.240+** |
| Mata Kuliah Terkelola | **48** |
| Rata-rata Kehadiran | **94.2%** |
| Tingkat Kelulusan | **78%** |

---

## 5. For Who Section (Target Audience)

### Segmen Audiens yang Cocok Berdasarkan Fitur Nyata

---

#### 🎓 Mahasiswa / Learner
**"Fokus belajar, bukan mengurus administrasi."**

MORA dirancang untuk mahasiswa yang ingin:
- Mengakses **jadwal kuliah, tugas, dan ujian** dari mana saja
- Memantau **nilai KRS, KHS, dan transkrip sementara** secara real-time
- Mengajukan dan memantau proses **bimbingan tugas akhir** secara digital
- Mengurus **beasiswa, surat keterangan, permohonan UKT** tanpa antre
- Melacak **kredit poin kegiatan kemahasiswaan** secara otomatis
- Mendapat bantuan instan dari **AI Analysis Assistant** 24/7

---

#### 👨‍🏫 Dosen / Instruktur
**"Kelola kelas dan bimbingan skripsi dengan efisien."**

MORA mempermudah dosen yang ingin:
- Memantau **jadwal mengajar hari ini** secara sekilas via dashboard
- Memberikan **penilaian multi-format** (individu, kelompok, pre/post-test, praktikum)
- Memonitor **progress skripsi** semua mahasiswa bimbingan dalam satu tabel
- Menjadwalkan dan mengelola **seminar usulan & seminar hasil** mahasiswa
- Mengelola **kartu konsultasi bimbingan** secara digital
- Berperan sebagai **Pembimbing Akademik (PA)** dengan portal khusus

---

#### 🖥️ Administrator Akademik
**"Kontrol penuh atas data dan alur akademik institusi."**

MORA memberikan admin kemampuan untuk:
- Mengelola **master data mahasiswa, dosen, dan pegawai** secara terpusat
- Mengkonfigurasi **kelas, mata kuliah, dan assign lecturer** per semester
- Mengawasi pengajuan **beasiswa (mandiri & reguler)**, **UKT**, dan layanan lainnya
- Mengelola **jadwal perkuliahan dan akademik** secara sistematis
- Memantau manajemen **tugas akhir, thesis advisor, dan thesis supervision**
- Mengakses **transkrip nilai resmi** mahasiswa
- Mengelola **sertifikat & ko-asistensi** mahasiswa

---

## 6. Pricing Section Copy

### Teks Pengantar Pricing
> MORA hadir dengan model berlangganan yang fleksibel, disesuaikan dengan skala dan kebutuhan institusi pendidikan Anda. Dari program studi kecil hingga universitas besar — ada paket yang tepat untuk Anda.

### Tier yang Disarankan (Berdasarkan Indikasi di Sidebar)

| Tier | Nama | Target | Deskripsi |
|------|------|--------|-----------|
| 🎯 | **Starter** | Program Studi Kecil | Fitur akademik inti: jadwal, nilai, KRS/KHS, tugas akhir |
| ⚡ | **Professional** | Fakultas / Universitas | Semua fitur Starter + layanan kemahasiswaan lengkap, beasiswa, UKT |
| 🔥 | **Enterprise** | Universitas Besar | Semua fitur + AI Analysis Assistant, ko-asistensi, reporting institusional penuh |

> **Catatan:** Tier berlangganan ditandai dengan badge PRO di sidebar aplikasi (`langganan Anda akan segera berakhir` + tombol `Perpanjang`), mengindikasikan model SaaS berbasis subscription.

---

## 7. FAQ Section

**Q1: Apakah MORA dapat diakses dari smartphone?**
> Ya. MORA dibangun dengan desain responsif menggunakan Next.js dan Tailwind CSS. Antarmuka menyesuaikan diri dengan layar mobile, termasuk menu navigasi yang dapat dilipat (hamburger menu) untuk pengalaman mobile yang optimal.

**Q2: Bagaimana sistem keamanan login MORA bekerja?**
> MORA menggunakan autentikasi berbasis JWT (JSON Web Token) dengan request interceptor. Setiap permintaan ke server disertai token otorisasi, dan sistem mendukung "Remember Me" untuk sesi yang lebih lama. Role pengguna (mahasiswa, dosen, pegawai, admin) menentukan menu dan fitur yang dapat diakses.

**Q3: Apakah mahasiswa bisa mengajukan beasiswa langsung melalui MORA?**
> Ya. MORA menyediakan portal pengajuan beasiswa mandiri maupun beasiswa reguler secara online. Admin dapat memantau, memfilter, dan memproses seluruh pengajuan beasiswa dari satu dashboard terpusat.

**Q4: Bagaimana proses bimbingan skripsi dikelola di MORA?**
> MORA menyediakan alur lengkap tugas akhir: pengajuan judul → persetujuan dosen → bimbingan (kartu konsultasi digital) → seminar usulan → seminar hasil → penilaian akhir. Dosen dapat memonitor progress (%) setiap mahasiswa bimbingan secara real-time.

**Q5: Apakah ada fitur AI di MORA?**
> Ya. MORA memiliki **AI Analysis Assistant** — chatbot akademik berbasis model GPT-4o (MORA-Core) yang mampu menganalisis dokumen yang diunggah, merangkum penelitian, dan mengekstrak wawasan penting. Dokumen diproses secara terenkripsi untuk menjaga privasi.

**Q6: Apa saja layanan kemahasiswaan yang bisa diajukan secara online di MORA?**
> Beasiswa (mandiri & reguler), permohonan penyesuaian UKT, pengembalian UKT, surat keterangan masih kuliah, surat rekomendasi/delegasi, kredit poin kegiatan, transkrip nilai sementara, dan izin — semua tersedia secara digital.

**Q7: Bisakah dosen melihat jadwal mengajar hari ini langsung di dashboard?**
> Ya. Dashboard dosen menampilkan **Today Schedule Card** yang menampilkan jadwal mengajar hari ini secara langsung, dilengkapi statistik ringkasan seperti jumlah kelas aktif, mahasiswa bimbingan, dan status seminar.

---

## 8. Final CTA Section

### Headline Penutup
> **Transformasi cara kerja akademik Anda dimulai hari ini.**

### Subtext Urgensi / Value Reminder
> Bergabunglah bersama institusi yang telah mempercayakan manajemen akademik mereka kepada MORA. Dari satu platform, kelola seluruh siklus akademik — lebih cepat, lebih akurat, lebih transparan.

### CTA Button Text
`✨ Coba Demo Sekarang →` _(primary)_
`Hubungi Tim Kami` _(secondary)_

---

## 9. SEO Meta

### Meta Title
```
MORA — Platform Manajemen Akademik Terpadu untuk Kampus
```
*(59 karakter)*

### Meta Description
```
MORA adalah sistem manajemen akademik all-in-one untuk mahasiswa, dosen & admin. Kelola KRS, skripsi, nilai, jadwal, beasiswa & AI Assistant dalam satu platform.
```
*(157 karakter — potong hingga 155 jika perlu)*

### 10 Keyword Utama
1. `sistem informasi akademik kampus`
2. `platform LMS universitas Indonesia`
3. `manajemen skripsi online`
4. `portal akademik mahasiswa`
5. `sistem KRS online`
6. `manajemen tugas akhir digital`
7. `portal dosen penilaian online`
8. `layanan kemahasiswaan digital`
9. `chatbot AI akademik`
10. `sistem monitoring skripsi dosen`

---

## Validation Notes

### ✅ Klaim yang Terbukti Ada di Kode

| Klaim Marketing | Bukti di Kode |
|----------------|---------------|
| Dashboard terpadu per role | `src/features/dashboard/`, `src/features/dosen-dashboard/` |
| Manajemen tugas akhir end-to-end | `src/features/tugas-akhir/`, `src/features/dosen-monitoring-skripsi/`, `src/features/kartu-konsultasi/`, `src/features/dosen-seminar-usulan/`, `src/features/dosen-seminar-hasil/`, `src/features/dosen-bimbingan/` |
| AI Analysis Chatbot | `src/app/chatbot/page.tsx`, `src/features/chatbot/components/` (ChatInput, ChatMessages, DocumentSidebar) |
| Sistem penilaian multi-format | `src/features/dosen-penilaian/components/` (IndividualGradingForm, GroupGradingForm, PrePostTestForm, PraktikumTable) |
| Portal layanan kemahasiswaan | `src/features/layanan-beasiswa/`, `src/features/layanan-ukt/`, `src/features/pengembalian-ukt/`, `src/features/keterangan-masih-kuliah/`, `src/features/surat-rekomendasi-delegasi/`, `src/features/kredit-poin-mahasiswa/` |
| Jadwal visual dengan kalender & ekspor | `src/features/dosen-jadwal/components/SchedulesCalendar.tsx`, `CalendarExport.tsx` |
| Autentikasi berbasis JWT dengan role | `src/hooks/useAuth.tsx`, `src/services/authService.ts`, `src/services/axiosInstance.ts` |
| 4 role pengguna (mahasiswa, dosen, pegawai, admin) | `useAuth.tsx` type: `"mahasiswa" \| "dosen" \| "pegawai" \| "admin"` |
| Library digital (perpustakaan skripsi) | `src/features/library/components/` (ThesisGrid, LibraryStats, SearchFilters) |
| Sistem sertifikat kegiatan | `src/features/sertifikat/components/` (CertificationForm, CertificationList, CertificationStats) |
| KRS & KHS online | Menu sidebar student: `/student/krs`, `/student/khs` |
| Ko-asistensi (klinik/rotasi) | `src/features/ko-asistensi/components/` (ClerkshipLogs, ClerkshipEvaluations, RotationSchedules) |
| Yudisium | `src/features/yudisium/`, sidebar route `/akademik/yudisium` |
| Sistem beasiswa (mandiri + reguler) | `src/features/layanan-beasiswa/components/` (CreateBeasiswaMandiriModal, CreateBeasiswaRegulerModal) |
| Model berlangganan / PRO tier | Sidebar footer: badge PRO + teks "langganan Anda akan segera berakhir" + tombol Perpanjang |

---

### ⚠️ Klaim yang Perlu Perhatian

| Item | Status | Catatan |
|------|--------|---------|
| **Model GPT-4o MORA-Core** | ⚠️ Hanya label UI | Label "GPT-4o MORA-Core" terlihat di `chatbot/page.tsx` (line 67), namun integrasi API AI aktual tidak terlihat di codebase frontend — kemungkinan dihandle di backend. Jangan klaim sebagai fakta tanpa konfirmasi backend. |
| **Notifikasi real-time / push notification** | ⚠️ Belum terlihat aktif | Ikon Bell ada di sidebar (dikomentar) dan di landing page, namun tidak ada implementasi notifikasi aktif di kode — tandai sebagai `[planned]`. |
| **Statistik angka spesifik** (1.240 mahasiswa, 94.2% kehadiran) | ⚠️ Placeholder | Angka ini hanya hardcoded di `page.tsx` (STATS array) sebagai contoh visual. Pastikan diganti dengan data nyata dari institusi sebelum dipublikasikan. |
| **Pembayaran / Transaksi** | ❌ Tidak ditemukan | Menu "Transaksi" ada di sidebar tapi dikomentar. Jangan sertakan dalam marketing copy tanpa implementasi nyata. |
| **Pesan / Direct Message** | ❌ Tidak ditemukan | Menu "Pesan" ada di sidebar tapi dikomentar. Jangan klaim fitur chat antar pengguna ada. |

---

### 🔍 Fitur Penting yang Belum Ditonjolkan di Marketing Copy
Berikut fitur nyata yang tidak masuk 6 fitur utama namun patut dipertimbangkan untuk section tambahan:

- **Panum (Pendaftaran Ujian)** — `src/features/panum/` — mahasiswa mendaftar ujian secara digital
- **Ko-Asistensi (Klinik/Rotasi)** — cocok untuk institusi kedokteran/kesehatan
- **Digital Library (Repositori Skripsi)** — `src/features/library/` — browsing dan pencarian skripsi digital
- **Sertifikasi Kegiatan Mahasiswa** — `src/features/sertifikat/` — pencatatan dan manajemen sertifikat kegiatan
- **Assign Lecturer** — Admin dapat melakukan assignment dosen ke mata kuliah secara sistematis
- **Pembimbing Akademik (PA)** — dosen PA memiliki portal khusus untuk memantau mahasiswa bimbingan akademiknya

---

*File ini dibuat berdasarkan analisis kode nyata project MORA pada: **Selasa, 8 April 2026***
