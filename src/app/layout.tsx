import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import { ClientLayout } from "@/components/client-layout";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MORA — Platform Manajemen Akademik Terpadu untuk Kampus",
  description:
    "MORA adalah sistem manajemen akademik all-in-one untuk mahasiswa, dosen & admin. Kelola KRS, skripsi, nilai, jadwal, beasiswa & AI Assistant dalam satu platform.",
  keywords: [
    "sistem informasi akademik kampus",
    "platform LMS universitas Indonesia",
    "manajemen skripsi online",
    "portal akademik mahasiswa",
    "sistem KRS online",
    "manajemen tugas akhir digital",
    "portal dosen penilaian online",
    "layanan kemahasiswaan digital",
    "chatbot AI akademik",
    "sistem monitoring skripsi dosen",
  ],
  openGraph: {
    title: "MORA — Platform Manajemen Akademik Terpadu untuk Kampus",
    description:
      "Sistem manajemen akademik all-in-one: KRS, skripsi, nilai, jadwal, beasiswa & AI Assistant dalam satu platform.",
    type: "website",
  },
};

import SmoothScroll from "@/components/SmoothScroll";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${plusJakartaSans.variable} antialiased font-sans`}
      >
        <SmoothScroll />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
