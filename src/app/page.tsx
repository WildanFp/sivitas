"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import Folder from "@/components/ui/Folder";
import BubbleMenu from "@/components/BubbleMenu";

/* ─── Data Arrays ───────────────────────────────────────── */

const STATS = [
  { value: "1.240+", label: "Mahasiswa Aktif" },
  { value: "48", label: "Mata Kuliah Terkelola" },
  { value: "94.2%", label: "Rata-rata Kehadiran" },
  { value: "78%", label: "Tingkat Kelulusan" },
];

const VALUE_CARDS = [
  {
    icon: "target",
    title: "Semua Role, Satu Sistem",
    desc: "Mahasiswa, Dosen, dan Admin memiliki portal tersendiri yang dipersonalisasi sesuai peran mereka — tidak perlu berpindah-pindah aplikasi.",
    span: "md:col-span-8",
    bg: "bg-[#4f39f6]",
    text: "text-white",
    size: "large",
    bgIcon: "hub",
  },
  {
    icon: "bolt",
    title: "Proses Akademik End-to-End",
    desc: "Dari KRS hingga Yudisium, dari pengajuan judul skripsi hingga monitoring bimbingan — semua alur akademik tersedia dalam satu platform.",
    span: "md:col-span-4",
    bg: "bg-[#006b5f]",
    text: "text-white",
    size: "normal",
  },
  {
    icon: "smart_toy",
    title: "Didukung AI Generatif",
    desc: "Asisten AI (MORA AI Analysis) siap membantu analisis dokumen akademik, merangkum penelitian, dan mengekstrak wawasan cerdas 24/7.",
    span: "md:col-span-4",
    bg: "bg-[#fec802]",
    text: "text-[#6d5500]",
    size: "normal",
  },
  {
    icon: "shield",
    title: "Keamanan Berbasis Peran",
    desc: "Sistem autentikasi JWT dengan hak akses terpisah per role (mahasiswa, dosen, pegawai, admin) memastikan data institusi tetap aman.",
    span: "md:col-span-8",
    bg: "bg-[#eeeeee]",
    text: "text-[#1a1c1c]",
    size: "security",
  },
];

const PRICING = [
  {
    name: "Starter",
    price: "IDR 2jt",
    period: "/bln",
    target: "Program Studi Kecil",
    features: [
      "Fitur akademik inti",
      "Jadwal & Nilai",
      "KRS/KHS Online",
      "Tugas Akhir Digital",
    ],
    featured: false,
    cta: "Pilih Paket",
    icon: "check",
  },
  {
    name: "Professional",
    price: "IDR 7jt",
    period: "/bln",
    target: "Fakultas / Universitas",
    features: [
      "Semua fitur Starter",
      "Layanan Kemahasiswaan",
      "Manajemen Beasiswa",
      "Pengajuan & Monitoring UKT",
    ],
    featured: true,
    cta: "Pilih Paket",
    icon: "verified",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    target: "Universitas Besar",
    subtitle: "Untuk institusi dengan kebutuhan infrastruktur khusus dan AI terintegrasi.",
    features: [
      "Semua fitur Professional",
      "AI Analysis Assistant",
      "Sistem Ko-asistensi",
      "Reporting Institusional Penuh",
    ],
    featured: false,
    cta: "Hubungi Kami",
    icon: "check",
  },
];

const FOOTER_LINKS = {
  produk: [
    { label: "Fitur", href: "#fitur" },
    { label: "Harga", href: "#harga" },
    { label: "Demo", href: "/login" },
    { label: "Update", href: "#" },
  ],
  perusahaan: [
    { label: "Tentang Kami", href: "#" },
    { label: "Karir", href: "#" },
    { label: "Kontak", href: "#" },
    { label: "Blog", href: "#" },
  ],
  legalitas: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "SLA", href: "#" },
  ],
};

/* ─── Icon Component (Material Symbols) ─────────────────── */

function MIcon({
  name,
  fill = false,
  className = "",
  style,
}: {
  name: string;
  fill?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={{
        fontVariationSettings: fill
          ? "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24"
          : "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
        ...style,
      }}
    >
      {name}
    </span>
  );
}

const BUBBLE_ITEMS = [
  {
    label: 'Fitur Utama',
    href: '#fitur',
    rotation: -8,
    hoverStyles: { bgColor: '#4f39f6', textColor: '#ffffff' }
  },
  {
    label: 'Untuk Siapa',
    href: '#untuk-siapa',
    rotation: 8,
    hoverStyles: { bgColor: '#006b5f', textColor: '#ffffff' }
  },
  {
    label: 'Daftar Harga',
    href: '#harga',
    rotation: 8,
    hoverStyles: { bgColor: '#fec802', textColor: '#1a1c1c' }
  },
  {
    label: 'Coba Login',
    href: '/login',
    rotation: -8,
    hoverStyles: { bgColor: '#1a1c1c', textColor: '#ffffff' }
  }
];

const MoraLogo = () => (
  <div className="flex items-center gap-1.5 font-black text-xl tracking-tighter text-[#1a1c1c] ml-1">
    <svg width="24" height="24" viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(-45 50 50) translate(0, 10)">
        <rect x="23" y="45" width="14" height="35" rx="7" fill="currentColor" />
        <rect x="43" y="20" width="14" height="60" rx="7" fill="currentColor" />
        <rect x="63" y="20" width="14" height="40" rx="7" fill="currentColor" />
        <circle cx="70" cy="73" r="7" fill="currentColor" />
      </g>
    </svg>
    mora
  </div>
);

/* ─── Main Component ────────────────────────────────────── */

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f9f9f9] text-[#1a1c1c] antialiased overflow-x-hidden font-sans relative">

      {/* ── NAVBAR (BUBBLE MENU) ── */}
      <BubbleMenu
        logo={<MoraLogo />}
        items={BUBBLE_ITEMS}
        menuAriaLabel="Toggle navigation"
        menuBg="#ffffff"
        menuContentColor="#1a1c1c"
        useFixedPosition={true}
        animationEase="back.out(1.5)"
        animationDuration={0.5}
        staggerDelay={0.12}
        className="max-w-[7xl] mx-auto top-6 lg:top-8"
      />

      {/* ── HERO SECTION (FLAT DESIGN) ── */}
      <header className="relative w-full h-screen min-h-[700px] overflow-hidden bg-white">
        {/* Massive Purple Circle Background on the Right */}
        <div className="absolute top-[-10%] right-[-25%] w-[800px] h-[800px] lg:w-[1000px] lg:h-[1000px] bg-[#4f39f6] rounded-full z-0 hidden lg:block" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between w-full max-w-7xl mx-auto h-full px-6 pt-16">

          {/* Left: Text Content */}
          <div className="w-full lg:w-[50%] flex flex-col justify-center h-full xl:pl-0">
            <div className="text-left w-full space-y-4">

              {/* Headline Typography Blocks */}
              <h1 className="text-[2rem] md:text-6xl xl:text-[4.5rem] font-black tracking-tighter leading-[1.05] text-[#1a1c1c]">
                <span className="inline-block bg-[#4f39f6] text-white px-5 py-1 rounded-3xl mr-2 mb-2 lg:mb-3 pb-2">
                  satu
                </span>
                <span>platform,</span>
                <br />
                <span>semua kebutuhan</span>
                <br />
                <span className="inline-block bg-[#fec802] text-[#1a1c1c] px-6 py-1 rounded-3xl mt-2 lg:mt-4 pb-2">
                  akademikmu
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-lg md:text-xl text-[#464556] font-normal mt-4 max-w-[90%] lg:max-w-[85%] leading-snug">
                Kelola kurikulum, tugas, dan ujian dalam satu platform terintegrasi
              </p>

              {/* CTA Buttons */}
              <div className="pt-6">
                <button className="px-8 py-3.5 rounded-full bg-[#4f39f6] text-white font-bold text-sm md:text-base border-[3px] border-[#4f39f6] hover:bg-[#3504e0] transition-colors active:scale-95 duration-200">
                  Mulai Sekarang
                </button>
              </div>
            </div>
          </div>

          {/* Right: Hero Illustration strictly Flat */}
          <div className="w-full lg:w-[50%] relative flex items-end justify-end h-full">
            <img
              src="/assets/illustrations/students-group.png"
              alt="Grup mahasiswa belajar bersama dengan laptop dan buku"
              className="absolute bottom-[-20px] right-[-100px] xl:right-[-550px] w-[260%] xl:w-[220%] max-w-none object-contain origin-bottom"
            />
          </div>
        </div>
      </header>

      {/* ── BANNER SECTION ── */}
      {/* <section className="bg-[#f0f0f5] py-16 md:py-20 border-b-8 border-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-black text-[#4f39f6] mb-4 tracking-tighter">
            Semua yang kamu butuhin ada di mora
          </h2>
          <p className="text-lg md:text-xl text-[#6b7280] font-normal">
            Fitur yang dirancang khusus untuk memenuhi kebutuhan standar pendidikan modern.
          </p>
        </div>
      </section> */}

      {/* ── VALUE PROPOSITION ── */}
      <section id="fitur" className="py-24 md:py-32 bg-[#f0f0f5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 md:mb-24 text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-[#4f39f6]">
              Semua yang kamu butuhin ada di mora
            </h2>
            <p className="text-[#464556] max-w-2xl mx-auto font-medium">
              Fitur yang dirancang khusus untuk memenuhi kebutuhan standar pendidikan modern.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left: Illustration wrapper */}
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <img
                src="/assets/illustrations/student-laptop.png"
                alt="Ilustrasi Fitur Mora"
                className="w-full max-w-md object-contain"
              />
            </div>

            {/* Right: 2x2 Flat Cards Grid */}
            <div className="lg:col-span-7 grid md:grid-cols-2 gap-4 md:gap-6">

              {/* Card 1: Semua Role */}
              <div className="bg-[#2dd4bf] p-6 lg:p-8 rounded-2xl text-white flex flex-col justify-center min-h-[220px]">
                <h3 className="text-xl lg:text-2xl font-black leading-tight mb-4">
                  Semua Role,<br />Satu Sistem
                </h3>
                <p className="text-sm opacity-90 font-medium">
                  Mahasiswa, Dosen, dan Admin memiliki portal tersendiri yang dipersonalisasi sesuai peran — tidak berpindah-pindah aplikasi.
                </p>
              </div>

              {/* Card 2: End-to-End */}
              <div className="bg-[#fec802] p-6 lg:p-8 rounded-2xl text-[#1a1c1c] flex flex-col justify-center min-h-[220px] md:mt-12">
                <h3 className="text-xl lg:text-2xl font-black leading-tight mb-4">
                  Proses Akademik<br />End-to-End
                </h3>
                <p className="text-sm opacity-90 font-medium">
                  Dari KRS hingga Yudisium, pendaftaran skripsi hingga monitoring bimbingan — semua alur akademik tersedia dalam satu platform.
                </p>
              </div>

              {/* Card 3: AI */}
              <div className="bg-[#4f39f6] p-6 lg:p-8 rounded-2xl text-white flex flex-col justify-center min-h-[220px] md:-mt-12">
                <h3 className="text-xl lg:text-2xl font-black leading-tight mb-4 text-center md:text-left">
                  Didukung AI<br />Generatif
                </h3>
              </div>

              {/* Card 4: Security */}
              <div className="bg-[#3504e0] p-6 lg:p-8 rounded-2xl text-white flex flex-col justify-center min-h-[220px]">
                <h3 className="text-xl lg:text-2xl font-black leading-tight mb-4 text-right">
                  Keamanan<br />Berbasis Role
                </h3>
                <p className="text-xs opacity-80 mt-auto text-right">
                  Autentikasi JWT dengan hak akses terpisah per role (mahasiswa, dosen, pegawai, admin) memastikan data institusi tetap aman.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURE SHOWCASE (Light Flat Section) ── */}
      <section id="untuk-siapa" className="bg-white py-24 md:py-32 overflow-hidden border-t-8 border-[#f0f0f5]">
        <div className="max-w-7xl mx-auto px-6">

          {/* Section Header */}
          <div className="text-center mb-20 md:mb-28">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f0f0f5] text-[#3504e0] text-xs font-bold tracking-wider uppercase mb-6 border-2 border-transparent">
              <MIcon name="school" fill className="text-xs" />
              Untuk Siapa MORA?
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-[#1a1c1c]">
              Fitur yang Memahami <span className="text-white bg-[#3504e0] px-4 py-1 rounded-2xl inline-block -rotate-2">Peranmu.</span>
            </h2>
          </div>

          {/* Feature 1: Dashboard — Flat layout */}
          <div className="relative mb-24 md:mb-36">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              {/* Illustration — left side, strictly flat */}
              <div className="lg:col-span-5 relative order-2 lg:order-1 flex justify-center">
                {/* Flat background shape */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-[#4f39f6]/10 rounded-full z-0" />
                <div className="relative z-10 w-full max-w-lg lg:max-w-xl">
                  <img
                    className="w-full mx-auto hover:-translate-y-2 transition-transform duration-300"
                    src="/assets/illustrations/student-laptop.png"
                    alt="Mahasiswa mengakses dashboard akademik melalui laptop"
                  />
                </div>
              </div>

              {/* Text — right side with rigid flat accents */}
              <div className="lg:col-span-7 order-1 lg:order-2 lg:pl-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#3504e0] text-white font-bold text-[10px] rounded-full mb-4 uppercase tracking-widest">
                  <MIcon name="dashboard" fill className="text-sm" />
                  Dashboard
                </div>
                <h2 className="text-3xl md:text-5xl font-black leading-tight text-[#1a1c1c] mb-6">
                  Dashboard Akademik Terpadu
                </h2>
                <p className="text-lg text-[#464556] leading-relaxed mb-8 max-w-lg font-medium">
                  Pantau semua aktivitas akademik — nilai, kehadiran, jadwal, dan
                  progress studi — dalam satu tampilan ringkas yang intuitif dan
                  real-time.
                </p>
                <div className="p-5 rounded-2xl bg-[#f5f5f5] text-[#464556] max-w-lg border-l-8 border-[#3504e0]">
                  <p className="font-medium text-sm">
                    "Tidak ada lagi informasi yang terlewat. Mahasiswa, dosen,
                    dan admin masing-masing mendapat ringkasan yang relevan sesuai
                    peran mereka."
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2: Tugas Akhir — Flat Layout */}
          <div className="relative mt-24 md:mt-32">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              {/* Text — left side */}
              <div className="lg:col-span-7 lg:pr-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#006b5f] text-white font-bold text-[10px] rounded-full mb-4 uppercase tracking-widest">
                  <MIcon name="history_edu" fill className="text-sm" />
                  Tugas Akhir
                </div>
                <h2 className="text-3xl md:text-5xl font-black leading-tight text-[#1a1c1c] mb-6">
                  Manajemen Tugas Akhir &amp; Skripsi
                </h2>
                <p className="text-lg text-[#464556] leading-relaxed mb-8 max-w-lg font-medium">
                  Kelola seluruh perjalanan skripsi mahasiswa — dari pengajuan
                  judul, bimbingan berkala, seminar usulan, seminar hasil, hingga
                  penilaian akhir — secara terstruktur.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
                  <div className="p-5 rounded-2xl bg-[#f5f5f5] border-2 border-transparent hover:border-[#006b5f] transition-colors">
                    <div className="flex items-center gap-2 text-[#006b5f] font-bold mb-2">
                      <MIcon name="monitoring" fill className="text-xl" />
                      Monitoring Progress
                    </div>
                    <p className="text-sm text-[#464556]">
                      Dosen memantau progress seluruh bimbingan sekaligus.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-[#f5f5f5] border-2 border-transparent hover:border-[#006b5f] transition-colors">
                    <div className="flex items-center gap-2 text-[#006b5f] font-bold mb-2">
                      <MIcon name="forum" fill className="text-xl" />
                      Konsultasi Digital
                    </div>
                    <p className="text-sm text-[#464556]">
                      Riwayat revisi dan catatan tidak akan hilang atau terlewat.
                    </p>
                  </div>
                </div>
              </div>

              {/* Illustration — right side, completely flat */}
              <div className="lg:col-span-5 relative flex justify-center mt-12 lg:mt-0">
                {/* Solid shape background instead of blurs */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#fec802]/20 rounded-full z-0" />
                <div className="relative z-10 w-full max-w-md lg:max-w-lg">
                  <img
                    className="w-full mx-auto hover:-translate-y-2 transition-transform duration-300 relative z-10"
                    src="/assets/illustrations/student-raising-hand.png"
                    alt="Mahasiswa aktif"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Feature 3: Foldering System - Flat */}
          <div className="relative mt-24 md:mt-32 mb-16">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              {/* Animation — left side */}
              <div className="lg:col-span-5 relative order-2 lg:order-1 flex justify-center py-12">
                {/* <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-[#54fbe3]/20 rounded-full z-0" /> */}
                <div className="relative z-10 hover:scale-[1.05] transition-transform duration-300">
                  <div style={{ height: "150px", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Folder
                      size={1.5}
                      color="#3504e0"
                      className="custom-folder mb-20 drop-shadow-none"
                      items={[
                        <div key="1" className="flex items-center justify-center h-full w-full font-bold text-xs text-[#3504e0] bg-white border-2 border-[#3504e0] rounded-md p-1">Tugas</div>,
                        <div key="2" className="flex items-center justify-center h-full w-full font-bold text-xs text-[#3504e0] bg-white border-2 border-[#3504e0] rounded-md p-1">Skripsi</div>,
                        <div key="3" className="flex items-center justify-center h-full w-full font-bold text-[10px] text-[#3504e0] bg-white border-2 border-[#3504e0] rounded-md p-1 leading-tight text-center">Ujian</div>
                      ]}
                    />
                  </div>
                </div>
              </div>

              {/* Text — right side */}
              <div className="lg:col-span-7 order-1 lg:order-2 lg:pl-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#fec802] text-[#6d5500] font-bold text-[10px] rounded-full mb-4 uppercase tracking-widest">
                  <MIcon name="folder_open" fill className="text-sm" />
                  Manajemen Berkas
                </div>
                <h2 className="text-3xl md:text-5xl font-black leading-tight text-[#1a1c1c] mb-6">
                  Atur Folder Dokumen Sesuka Hati
                </h2>
                <p className="text-lg text-[#464556] leading-relaxed mb-8 max-w-lg font-medium">
                  Mahasiswa memiliki kontrol penuh atas pengkategorian dokumen perkuliahan. Buat folder-folder tertutup secara mandiri untuk mengorganisir perjalanan akademis dengan lebih rapi.
                </p>
                {/* <div className="p-5 rounded-2xl bg-[#f5f5f5] max-w-lg border-2 border-transparent">
                  <div className="flex items-center gap-4 text-[#464556]">
                    <div className="w-12 h-12 rounded-full bg-[#fec802] flex items-center justify-center shrink-0">
                      <span className="text-xl">👉</span>
                    </div>
                    <p className="text-sm font-medium">Anda bisa berinteraksi dengan <span className="text-[#3504e0] font-bold">klik dan sentuh folder</span> di sebelah kiri untuk melihat fungsionalitasnya!</p>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FITUR DASHBOARD (FLAT BENTO CARDS) ── */}
      <section id="sorotan-kelas" className="py-24 md:py-40 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">

            {/* Left: Text & Button */}
            <div className="lg:col-span-4 space-y-6 z-40 relative">
              <div className="inline-flex px-3 py-1 bg-[#4f39f6] text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full">
                Manajemen Kelas
              </div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-[#1a1c1c] leading-[1.1]">
                Advanced Management <br /><span className="text-[#3504e0]">Made Easy</span>
              </h2>
              <p className="text-[#464556] text-lg leading-relaxed py-2">
                Pahami tren mahasiwa, jadwalkan pengajar secara otomatis, dan tangani seluruh tugas aktif di dalam satu kontrol cerdas yang tervisualisasi penuh.
              </p>
              <button className="px-8 py-3.5 border-2 border-[#1a1c1c] text-[#1a1c1c] font-bold text-sm tracking-widest uppercase rounded-full hover:bg-[#1a1c1c] hover:text-white transition-colors duration-300">
                Read More
              </button>
            </div>

            {/* Right: Floating Dashboard Composition (FLAT) */}
            <div className="lg:col-span-8 relative h-[800px] md:h-[650px] w-full flex items-center justify-center">

              {/* Fake Background App Frame */}
              <div className="absolute right-0 md:-right-10 top-1/2 -translate-y-1/2 w-full md:w-[85%] h-[550px] bg-[#f0f0f5] rounded-[2rem] overflow-hidden">
                <div className="h-10 bg-[#e0e0e0] flex items-center px-4 gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#fec802]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#2dd4bf]"></div>
                </div>
                <div className="p-8 grid grid-cols-4 gap-6">
                  <div className="col-span-4 h-12 bg-white rounded-lg"></div>
                  <div className="col-span-1 h-32 bg-white rounded-lg"></div>
                  <div className="col-span-2 h-32 bg-white rounded-lg"></div>
                  <div className="col-span-1 h-32 bg-white rounded-lg"></div>
                </div>
              </div>

              {/* CARD 1: Jadwal Pengajar (Top Right) */}
              <div className="absolute top-[5%] md:top-[10%] right-[5%] md:right-[0%] w-80 bg-white rounded-3xl border border-[#e0e0e0] p-8 hover:-translate-y-2 transition-transform duration-300 z-20">
                <div className="flex items-center gap-3 mb-6">
                  <h3 className="font-bold text-base text-[#1a1c1c]">Jadwal Pengajar</h3>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center mb-6 divide-x divide-gray-100">
                  <div>
                    <p className="text-[10px] text-gray-500 font-bold mb-1">TERSEDIA</p>
                    <p className="text-xl font-black text-[#1a1c1c]">51</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 font-bold mb-1">SIBUK</p>
                    <p className="text-xl font-black text-[#1a1c1c]">23</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 font-bold mb-1">CUTI</p>
                    <p className="text-xl font-black text-[#1a1c1c]">09</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#e0e0e0]"></div>
                      <div>
                        <p className="font-bold text-[#1a1c1c] text-xs">Dr. Sarah Chen</p>
                      </div>
                    </div>
                    <span className="text-[9px] font-bold text-white bg-[#006b5f] px-2 py-0.5 rounded-md">Tersedia</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#e0e0e0]"></div>
                      <div>
                        <p className="font-bold text-[#1a1c1c] text-xs">Prof. J. Wilson</p>
                      </div>
                    </div>
                    <span className="text-[9px] font-bold text-white bg-[#ff5f56] px-2 py-0.5 rounded-md">Mengajar</span>
                  </div>
                </div>
              </div>

              {/* CARD 2: Tugas Terbaru (Middle, shifted left) */}
              <div className="absolute top-[40%] md:top-[30%] left-[5%] md:left-[10%] w-[340px] bg-white rounded-3xl border border-[#e0e0e0] p-6 hover:-translate-y-2 transition-transform duration-300 z-10">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="font-bold text-sm text-[#1a1c1c]">Tugas Terbaru</h3>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-2 rounded-xl bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-[#4f39f6] flex items-center justify-center text-white text-xs">π</div>
                      <div>
                        <p className="font-bold text-[#1a1c1c] text-xs">Kuis Matematika</p>
                        <p className="text-[9px] text-gray-500">Aljabar Linear</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] text-[#4f39f6] font-bold">14:00</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded-xl bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-[#006b5f] flex items-center justify-center text-white text-xs"><MIcon name="science" className="text-[12px]" /></div>
                      <div>
                        <p className="font-bold text-[#1a1c1c] text-xs">Lab Sains</p>
                        <p className="text-[9px] text-gray-500">Fisika</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] text-red-500 font-bold">HARI INI</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded-xl bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 text-xs"><MIcon name="menu_book" className="text-[12px]" /></div>
                      <div>
                        <p className="font-bold text-[#1a1c1c] text-xs">Draf Esai</p>
                        <p className="text-[9px] text-gray-500">Sastra</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] text-gray-500 font-bold">22 JAN</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CARD 3: Donut Chart (Bottom Right) */}
              <div className="absolute bottom-[0%] md:bottom-[5%] left-[20%] md:left-[35%] w-64 bg-white rounded-[2rem] border border-[#e0e0e0] p-8 hover:-translate-y-2 transition-transform duration-300 z-30">
                <div className="relative flex justify-center items-center h-32 mb-6">
                  {/* CSS Donut Chart */}
                  <div className="w-32 h-32 rounded-full border-[10px] border-[#f0f0f5] relative"
                    style={{
                      background: "conic-gradient(#2dd4bf 0% 30%, #4f39f6 30% 75%, #ff5f56 75% 100%)",
                      borderRadius: "50%",
                      WebkitMask: "radial-gradient(transparent 58%, black 59%)",
                      mask: "radial-gradient(transparent 58%, black 59%)"
                    }}
                  />
                  <div className="absolute inset-0 flex flex-col justify-center items-center">
                    <span className="text-[8px] text-gray-500 font-bold tracking-wider mb-1">TOTAL</span>
                    <span className="text-2xl font-black text-[#1a1c1c] leading-none">534</span>
                  </div>
                </div>

                <div className="flex justify-between text-center px-2">
                  <div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#2dd4bf] mx-auto mb-1" />
                    <p className="text-[10px] text-gray-800 font-bold">120</p>
                  </div>
                  <div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#4f39f6] mx-auto mb-1" />
                    <p className="text-[10px] text-gray-800 font-bold">249</p>
                  </div>
                  <div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56] mx-auto mb-1" />
                    <p className="text-[10px] text-gray-800 font-bold">165</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ── APP SHOWCASE GALERI (FLAT DESIGN) ── */}
      <section id="galeri-app" className="py-24 md:py-40 bg-white text-[#1a1c1c] relative overflow-hidden border-t-8 border-[#f0f0f5]">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16 md:mb-32 space-y-6 max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase text-[#1a1c1c]">
              Tampilan <span className="text-[#3504e0] bg-[#e3dfff] px-4 py-1 rounded-2xl">Modern</span> & Intuitif.
            </h2>
            <p className="text-lg md:text-xl text-[#464556] leading-relaxed max-w-3xl mx-auto font-medium">
              MORA dirancang dengan antarmuka yang bersih, fungsional, dan ramah pengguna. Berikut adalah cuplikan langsung fitur ekosistem.
            </p>
          </div>
        </div>

        {/* Mockup 1: Flat Edge layout on the left */}
        <div className="mt-20 relative z-10 w-full overflow-visible">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">

            {/* Left: Floating Mockup bleeding off the left edge (Flat layout) */}
            <div className="lg:col-span-7 relative flex items-center justify-end order-2 lg:order-1">
              {/* Decorative solid shape background instead of glow */}
              <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[80%] h-[120%] bg-[#f5f5f5] rounded-r-[4rem] z-0" />

              {/* Hidden spacer to push parent height */}
              {/* <div className="w-full h-[400px] md:h-[600px]"></div> */}

              {/* The huge image spilling to the left, flat */}
              <div className="absolute top-1/2 -translate-y-1/2 right-0 w-[140%] md:w-[150%] max-w-[1300px] z-10 origin-right flex items-center justify-center">
                <img
                  src="/assets/mockups/dashboard-floating.png"
                  alt="Manajemen Kelas MORA Multidevice"
                  className="w-full h-auto object-contain transition-transform duration-500 hover:translate-x-4"
                />
              </div>
            </div>

            {/* Right: Narration */}
            <div className="lg:col-span-5 space-y-6 relative z-20 order-1 lg:order-2 lg:pl-10">
              <div className="w-16 h-16 rounded-2xl bg-[#006b5f] flex items-center justify-center mb-6">
                <MIcon name="data_usage" fill className="text-white text-3xl" />
              </div>
              <h3 className="text-3xl md:text-5xl font-black tracking-tighter leading-tight text-[#1a1c1c]">
                Manajemen Kelas <br />
                <span className="text-[#006b5f]">Tanpa Batas.</span>
              </h3>
              <p className="text-[#464556] text-lg leading-relaxed font-medium">
                Kelola ribuan data interaksi maupun presensi mahasiswa dengan visualisasi informatif. Akses analitik performa kehadiran serta tingkat kelulusan secara seketika dan fleksibel dari berbagai ukuran layar.
              </p>

              <ul className="space-y-4 pt-4">
                <li className="flex items-center gap-4 text-[#464556] font-bold">
                  <div className="w-6 h-6 flex items-center justify-center text-[#006b5f]">
                    <span className="text-xl">➔</span>
                  </div>
                  Visualisasi Akumulasi Data & Tren
                </li>
                <li className="flex items-center gap-4 text-[#464556] font-bold">
                  <div className="w-6 h-6 flex items-center justify-center text-[#006b5f]">
                    <span className="text-xl">➔</span>
                  </div>
                  Responsif di Berbagai Perangkat
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Mockup 2: Laptop Display Flat on the right */}
        <div className="mt-32 md:mt-56 relative z-10 w-full overflow-visible mb-24">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">

            {/* Left: Narration */}
            <div className="lg:col-span-5 space-y-6 relative z-20">
              <div className="w-16 h-16 rounded-2xl bg-[#3504e0] flex items-center justify-center mb-6">
                <MIcon name="dashboard" fill className="text-white text-3xl" />
              </div>
              <h3 className="text-3xl md:text-5xl font-black tracking-tighter leading-tight text-[#1a1c1c]">
                Pusat Kendali <br />
                <span className="text-[#3504e0]">Kelas Anda.</span>
              </h3>
              <p className="text-[#464556] text-lg leading-relaxed font-medium">
                Dapatkan kendali penuh melalui dashboard berorientasi objek. Pantau status seluruh <b>Mata Kuliah</b> yang sedang berjalan, dan atur ketersediaan hingga absen kehadiran.
              </p>

              <ul className="space-y-4 pt-4">
                <li className="flex items-center gap-4 text-[#464556] font-bold">
                  <div className="w-6 h-6 flex items-center justify-center text-[#3504e0]">
                    <span className="text-xl">➔</span>
                  </div>
                  Distribusi Mata Kuliah Real-time
                </li>
                <li className="flex items-center gap-4 text-[#464556] font-bold">
                  <div className="w-6 h-6 flex items-center justify-center text-[#3504e0]">
                    <span className="text-xl">➔</span>
                  </div>
                  Status Ketersediaan Pengajar
                </li>
              </ul>
            </div>

            {/* Right: Laptop bleeding off the edge */}
            <div className="lg:col-span-7 relative flex items-center justify-start">
              {/* Decorative solid shape background */}
              {/* <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[80%] h-[120%] bg-[#f5f5f5] rounded-l-[4rem] z-0" /> */}

              {/* Hidden spacer to push parent height */}
              <div className="w-full h-[400px] md:h-[600px]"></div>

              {/* The huge image spilling to the right */}
              <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[140%] md:w-[150%] max-w-[1300px] z-10 origin-left flex items-center justify-center">
                <img
                  src="/assets/mockups/dashboard-laptop.png"
                  alt="Dashboard MORA di Laptop"
                  className="w-full h-auto object-contain transition-transform duration-500 hover:-translate-x-4"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      {/* <section id="harga" className="py-24 md:py-32 bg-[#f9f9f9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 md:mb-20 space-y-4">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">
              Harga
            </h2>
            <p className="text-[#464556] font-medium text-lg max-w-3xl mx-auto">
              MORA hadir dengan model berlangganan yang fleksibel, disesuaikan
              dengan skala dan kebutuhan institusi pendidikan Anda. Dari program
              studi kecil hingga universitas besar — ada paket yang tepat untuk
              Anda.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-center mt-12">
            {PRICING.map((plan) => (
              <div
                key={plan.name}
                className={`${plan.featured
                  ? "bg-[#3504e0] text-white border-[3px] border-[#3504e0] relative scale-100 md:scale-105 z-10"
                  : "bg-white border-2 border-gray-200"
                  } p-8 md:p-10 rounded-3xl transition-all duration-300`}
              >
                {plan.featured && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#fec802] text-[#6d5500] px-6 py-1 rounded-full font-black text-[10px] uppercase tracking-[0.2em] border-2 border-[#6d5500]">
                    Paling Populer
                  </div>
                )}

                <div
                  className={`text-lg font-black tracking-tight ${plan.featured ? "text-indigo-200" : "text-[#464556]"
                    } mb-4`}
                >
                  {plan.name}
                </div>

                <div className="flex items-baseline gap-1 mb-8">
                  <span
                    className={`${plan.price === "Custom" ? "text-4xl" : "text-5xl"
                      } font-black tracking-tighter`}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span
                      className={
                        plan.featured ? "text-indigo-200 font-bold" : "text-[#464556] font-bold"
                      }
                    >
                      {plan.period}
                    </span>
                  )}
                </div>

                <p
                  className={`text-sm font-bold ${plan.featured ? "text-[#54fbe3]" : "text-[#3504e0]"
                    } mb-4`}
                >
                  {plan.target}
                </p>

                {plan.subtitle && (
                  <p
                    className={`text-sm font-medium ${plan.featured ? "text-indigo-100" : "text-[#464556]"
                      } mb-4`}
                  >
                    {plan.subtitle}
                  </p>
                )}

                <ul className="space-y-4 mb-12">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm font-bold">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${plan.featured ? "bg-[#54fbe3]" : "bg-[#3504e0]"}`}>
                        <span className={plan.featured ? "text-[#006b5f]" : "text-white"}>✔</span>
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-4 rounded-full font-black border-[3px] transition-all cursor-pointer overflow-hidden ${plan.featured
                    ? "bg-[#54fbe3] text-[#006b5f] border-[#006b5f] hover:bg-[#006b5f] hover:text-[#54fbe3]"
                    : "border-[#1a1c1c] text-[#1a1c1c] hover:bg-[#1a1c1c] hover:text-white"
                    }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* ── FINAL CTA (FLAT) ── */}
      <section className="py-16 md:py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="bg-[#1a1c1c] rounded-[3rem] p-10 md:p-16 lg:p-24 relative overflow-visible border-4 border-[#1a1c1c]">
            {/* Flat block decor */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#4f39f6] rounded-bl-[3rem] rounded-tr-[2.5rem]"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#fec802] rounded-tr-[3rem] rounded-bl-[2.5rem]"></div>

            <div className="relative z-10 grid lg:grid-cols-5 gap-10 items-center">
              {/* Text Content */}
              <div className="lg:col-span-3 text-center lg:text-left space-y-8">
                <div className="inline-flex px-3 py-1 bg-[#2dd4bf] text-[#006b5f] font-black uppercase tracking-widest text-[10px] rounded-full">
                  Mulai Sekarang
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tighter">
                  Transformasi akademik <span className="text-[#54fbe3]">dimulai hari ini.</span>
                </h2>
                <p className="text-gray-300 text-lg md:text-xl max-w-2xl font-medium">
                  Bergabunglah bersama institusi yang telah mempercayakan manajemen
                  akademik mereka. Dari satu platform, kelola seluruh
                  siklus akademik lebih cepat dan terpusat.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                  <Link href="/login">
                    <button className="px-10 py-5 rounded-full bg-[#4f39f6] text-white font-black text-sm md:text-base border-[3px] border-[#4f39f6] hover:bg-[#3504e0] transition-colors cursor-pointer uppercase tracking-widest">
                      Coba Demo →
                    </button>
                  </Link>
                  <button className="px-10 py-5 rounded-full bg-white text-[#1a1c1c] font-black text-sm md:text-base border-[3px] border-white hover:bg-transparent hover:text-white transition-colors cursor-pointer uppercase tracking-widest">
                    Hubungi Tim
                  </button>
                </div>
              </div>
              {/* Illustration */}
              <div className="lg:col-span-2 flex justify-center">
                <img
                  src="/assets/illustrations/graduates-celebrating.png"
                  alt="Wisudawan merayakan kelulusan"
                  className="w-full max-w-xs lg:max-w-sm hover:-translate-y-4 transition-transform duration-500 relative z-20"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-slate-900 w-full rounded-t-[24px] border-t border-slate-800 text-sm">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-7xl mx-auto px-8 py-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-6">
            <div className="text-xl font-bold text-white">MORA Academic</div>
            <p className="text-slate-400 leading-relaxed">
              Platform Learning Management System tercanggih untuk ekosistem
              pendidikan modern di Indonesia.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-[#3504e0] transition-colors cursor-pointer">
                <MIcon name="public" className="text-lg" />
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-[#3504e0] transition-colors cursor-pointer">
                <MIcon name="share" className="text-lg" />
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-[#3504e0] transition-colors cursor-pointer">
                <MIcon name="mail" className="text-lg" />
              </div>
            </div>
          </div>

          {/* Produk */}
          <div>
            <h4 className="text-white font-semibold mb-6">Produk</h4>
            <ul className="space-y-4">
              {FOOTER_LINKS.produk.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Perusahaan */}
          <div>
            <h4 className="text-white font-semibold mb-6">Perusahaan</h4>
            <ul className="space-y-4">
              {FOOTER_LINKS.perusahaan.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legalitas */}
          <div>
            <h4 className="text-white font-semibold mb-6">Legalitas</h4>
            <ul className="space-y-4">
              {FOOTER_LINKS.legalitas.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="max-w-7xl mx-auto px-8 py-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-slate-400 text-xs">
            © 2026 MORA Academic LMS. All rights reserved.
          </div>
          <div className="flex gap-6 text-xs text-slate-500">
            <span>Dibuat dengan bangga di Indonesia 🇮🇩</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
