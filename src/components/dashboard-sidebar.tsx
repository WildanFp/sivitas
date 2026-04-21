'use client';

import {
  LayoutDashboard,
  MessageSquare,
  Calendar,
  Bell,
  ArrowRightLeft,
  LogOut,
  Sparkles,
  GraduationCap,
  UserCheck2,
  BookDashed,
  BotIcon,
  Activity,
  Award,
  ClipboardList,
  FileCheck,
  Beaker,
  Scroll,
  FileText,
  Presentation,
  IdCard,
  User,
  List,
  BookCheck,
  ChevronRight,
  ChevronDown,
  Box,
  ArrowDownLeft,
} from 'lucide-react';

import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
  useSidebar,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/components/ui/sidebar';
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/useAuth';

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { state } = useSidebar();
  const isCollapsed = state === 'collapsed';
  const { user } = useAuth();

  const menuButtonStyle = cn(
    'h-11 rounded-xl text-slate-500 hover:bg-slate-50 data-[active=true]:bg-indigo-600 data-[active=true]:text-white data-[active=true]:shadow-md transition-all duration-300',
    isCollapsed && 'h-10 w-10 p-0 justify-center mx-auto',
  );

  const handleLogout = () => {
    router.push('/login');
  };

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader
        className={cn(
          'p-4',
          isCollapsed && 'p-0 h-20 flex items-center justify-center',
        )}
      >
        <div className={cn('flex items-center gap-3', isCollapsed && 'gap-0')}>
          <div
            className={cn(
              'bg-indigo-600 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-indigo-200 transition-all duration-300',
              isCollapsed ? 'w-10 h-10' : 'w-10 h-10',
            )}
          >
            <Sparkles className="text-white" size={isCollapsed ? 22 : 24} />
          </div>
          {!isCollapsed && (
            <span className="text-lg font-semibold tracking-tight text-slate-900 animate-in fade-in duration-500">
              MORA
            </span>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className={cn('px-4 gap-4', isCollapsed && 'px-0 gap-0')}>
        {/* ==========================================
            MENU UMUM (SEMUA ROLE)
            ========================================== */}
        <SidebarGroup>
          {!isCollapsed && (
            <SidebarGroupLabel className="px-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
              Menu Utama
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === '/dashboard'}
                  tooltip="Dashboard"
                  className={menuButtonStyle}
                >
                  <Link href="/dashboard">
                    <LayoutDashboard className={cn(isCollapsed && 'size-5')} />
                    {!isCollapsed && <span>Dashboard</span>}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {/* <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  tooltip="Pesan"
                  className={menuButtonStyle}
                >
                  <Link href="#">
                    <MessageSquare className={cn(isCollapsed && 'size-5')} />
                    {!isCollapsed && <span>Pesan</span>}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === '/chatbot'}
                  tooltip="Chatbot"
                  className={menuButtonStyle}
                >
                  <Link href="/chatbot">
                    <BotIcon className={cn(isCollapsed && 'size-5')} />
                    {!isCollapsed && <span>Chatbot AI</span>}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  tooltip="Notifikasi"
                  className={menuButtonStyle}
                >
                  <Link href="#">
                    <Bell className={cn(isCollapsed && 'size-5')} />
                    {!isCollapsed && <span>Notifikasi</span>}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  tooltip="Transaksi"
                  className={menuButtonStyle}
                >
                  <Link href="#">
                    <ArrowRightLeft className={cn(isCollapsed && 'size-5')} />
                    {!isCollapsed && <span>Transaksi</span>}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem> */}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* ==========================================
            KHUSUS ROLE MAHASISWA
            ========================================== */}
        {user?.role === 'mahasiswa' && (
          <>
            {/* Grup Perkuliahan Mahasiswa */}
            <SidebarGroup>
              {!isCollapsed && (
                <SidebarGroupLabel className="px-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
                  Perkuliahan
                </SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/student/jadwal'} tooltip="Jadwal" className={menuButtonStyle}>
                      <Link href="/student/jadwal">
                        <Calendar className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Jadwal</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/student/tugas'} tooltip="Tugas/Projek" className={menuButtonStyle}>
                      <Link href="/student/tugas">
                        <ClipboardList className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Tugas/Projek</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/student/ujian'} tooltip="Daftar Ujian" className={menuButtonStyle}>
                      <Link href="/student/ujian">
                        <FileCheck className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Daftar Ujian</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/student/praktikum'} tooltip="Daftar Praktikum" className={menuButtonStyle}>
                      <Link href="/student/praktikum">
                        <Beaker className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Daftar Praktikum</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Grup Akademik Mahasiswa */}
            <SidebarGroup>
              {!isCollapsed && (
                <SidebarGroupLabel className="px-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
                  Akademik
                </SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/student/krs'} tooltip="KRS" className={menuButtonStyle}>
                      <Link href="/student/krs">
                        <List className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>KRS</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/student/khs'} tooltip="KHS" className={menuButtonStyle}>
                      <Link href="/student/khs">
                        <FileText className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>KHS</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/akademik/bimbingan'} tooltip="Bimbingan" className={menuButtonStyle}>
                      <Link href="/akademik/bimbingan">
                        <MessageSquare className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Bimbingan</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/student/nilai-akhir'} tooltip="Nilai Akhir" className={menuButtonStyle}>
                      <Link href="/student/nilai-akhir">
                        <Scroll className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Nilai Akhir</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  {/* Tugas Akhir Mahasiswa */}
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/student/tugas-akhir'} tooltip="Tugas Akhir" className={menuButtonStyle}>
                      <Link href="/student/tugas-akhir">
                        <BookCheck className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Tugas Akhir</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/student/panum'} tooltip="Panum" className={menuButtonStyle}>
                      <Link href="/student/panum">
                        <Calendar className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Panum</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/akademik/yudisium'} tooltip="Yudisium" className={menuButtonStyle}>
                      <Link href="/akademik/yudisium">
                        <Award className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Yudisium</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Grup Tugas Akhir Mahasiswa */}
            <SidebarGroup>
              {!isCollapsed && (
                <SidebarGroupLabel className="px-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
                  Tugas Akhir
                </SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  {/* Pengajuan Judul */}
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/student/pengajuan-judul'} tooltip="Pengajuan Judul" className={menuButtonStyle}>
                      <Link href="/student/pengajuan-judul">
                        <BookDashed className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Pengajuan Judul</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/tugas-akhir/seminar'} tooltip="Pengajuan Seminar" className={menuButtonStyle}>
                      <Link href="/tugas-akhir/seminar">
                        <Presentation className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Pengajuan Seminar</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  {/* Kartu Konsultasi (Dropdown) */}
                  <Collapsible asChild defaultOpen={pathname.startsWith('/tugas-akhir/kartu-konsultasi')} className="group/collapsible">
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton tooltip="Kartu Konsultasi" className={menuButtonStyle} isActive={pathname.startsWith('/tugas-akhir/kartu-konsultasi')}>
                          <IdCard className={cn(isCollapsed && 'size-5')} />
                          {!isCollapsed && <span>Kartu Konsultasi</span>}
                          <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          <SidebarMenuSubItem>
                            <SidebarMenuSubButton asChild isActive={pathname === '/tugas-akhir/kartu-konsultasi/list'}>
                              <Link href="#">
                                <span>List</span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                          <SidebarMenuSubItem>
                            <SidebarMenuSubButton asChild isActive={pathname === '/tugas-akhir/kartu-konsultasi/cetak'}>
                              <Link href="#">
                                <span>Cetak</span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </SidebarMenuItem>
                  </Collapsible>

                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/tugas-akhir/biodata'} tooltip="Biodata" className={menuButtonStyle}>
                      <Link href="/tugas-akhir/biodata">
                        <User className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Biodata</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Grup Layanan Kemahasiswaan */}
            <SidebarGroup>
              {!isCollapsed && (
                <SidebarGroupLabel className="px-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
                  Kemahasiswaan (Layanan)
                </SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname.startsWith('/layanan/beasiswa')} tooltip="Beasiswa" className={menuButtonStyle}>
                      <Link href="/beasiswa">
                        <GraduationCap className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Beasiswa</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/layanan/izin'} tooltip="Izin" className={menuButtonStyle}>
                      <Link href="#">
                        <FileText className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Izin</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/layanan/ukt'} tooltip="Pengajuan UKT" className={menuButtonStyle}>
                      <Link href="#">
                        <ArrowRightLeft className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Pengajuan UKT</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/layanan/pengembalian-ukt'} tooltip="Pengembalian UKT" className={menuButtonStyle}>
                      <Link href="#">
                        <ArrowDownLeft className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Pengembalian UKT</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/layanan/transkrip'} tooltip="Transkrip Sementara" className={menuButtonStyle}>
                      <Link href="#">
                        <Scroll className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Transkrip Sementara</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/layanan/rekomendasi'} tooltip="Surat Rekomendasi" className={menuButtonStyle}>
                      <Link href="#">
                        <FileCheck className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Surat Rekomendasi</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/layanan/kredit-poin-mahasiswa'} tooltip="Kredit Poin" className={menuButtonStyle}>
                      <Link href="/layanan/kredit-poin-mahasiswa">
                        <Activity className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Kredit Poin</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname.startsWith('/layanan/keterangan-masih-kuliah')} tooltip="Keterangan Masih Kuliah" className={menuButtonStyle}>
                      <Link href="/layanan/keterangan-masih-kuliah">
                        <BookCheck className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Keterangan Masih Kuliah</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </>
        )}

        {/* ==========================================
            KHUSUS ROLE DOSEN
            ========================================== */}
        {user?.role === 'dosen' && (
          <>
            {/* Grup Tugas Akhir Dosen */}
            <SidebarGroup>
              {!isCollapsed && (
                <SidebarGroupLabel className="px-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
                  Tugas Akhir Dosen
                </SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  {/* S1 Skripsi (Dropdown) */}
                  <Collapsible asChild defaultOpen className="group/collapsible">
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton
                          tooltip="S1 Skripsi"
                          className={cn(
                            "h-11 rounded-xl text-slate-500 hover:bg-slate-50 data-[state=open]:bg-slate-50 data-[active=true]:bg-indigo-600 data-[active=true]:text-white data-[active=true]:shadow-md transition-all duration-300",
                            isCollapsed && "h-10 w-10 p-0 justify-center mx-auto",
                          )}
                        >
                          <BookCheck className={cn(isCollapsed && "size-5")} />
                          {!isCollapsed && <span>S1 Skripsi</span>}
                          {!isCollapsed && (
                            <ChevronRight className="ml-auto opacity-50 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                          )}
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent className="data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up overflow-hidden">
                        <SidebarMenuSub className="mr-0 pr-0">
                          {[
                            {
                              title: "Periode Pengajuan",
                              url: "/dosen/periode",
                            },
                            {
                              title: "Pengajuan Judul",
                              url: "/dosen/pengajuan",
                            },
                            {
                              title: "Seminar Usulan",
                              url: "/dosen/seminar-usulan",
                            },
                            {
                              title: "Seminar Hasil",
                              url: "/dosen/seminar-hasil",
                            },
                            {
                              title: "Surat Tugas",
                              url: "/dosen/surat-tugas",
                            },
                            {
                              title: "Bimbingan Dosen",
                              url: "/dosen/bimbingan-dosen",
                            },
                            {
                              title: "Monitoring Skripsi",
                              url: "/dosen/monitoring-skripsi",
                            },
                            {
                              title: "Nilai Skripsi",
                              url: "/dosen/nilai-skripsi",
                            },
                          ].map((item) => (
                            <SidebarMenuSubItem key={item.title}>
                              <SidebarMenuSubButton
                                asChild
                                isActive={pathname === item.url}
                                className={cn(
                                  "h-9 rounded-lg text-slate-500 hover:bg-slate-50 data-[active=true]:bg-indigo-50 data-[active=true]:text-indigo-600 font-medium transition-all duration-200",
                                )}
                              >
                                <Link href={item.url}>
                                  <span>{item.title}</span>
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </SidebarMenuItem>
                  </Collapsible>

                  {/* Jadwal Seminar (Top Level) */}
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/dosen/jadwal-seminar'} tooltip="Jadwal Seminar" className={menuButtonStyle}>
                      <Link href="/dosen/jadwal-seminar">
                        <Calendar className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Jadwal Seminar</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  {/* Kartu Konsultasi (Top Level) */}
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/dosen/kartu-konsultasi'} tooltip="Kartu Konsultasi" className={menuButtonStyle}>
                      <Link href="/dosen/kartu-konsultasi">
                        <IdCard className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Kartu Konsultasi</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Grup Perkuliahan Dosen */}
            <SidebarGroup>
              {!isCollapsed && (
                <SidebarGroupLabel className="px-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
                  Perkuliahan
                </SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/dosen/jadwal' || pathname.startsWith('/dosen/jadwal/')} tooltip="Jadwal" className={menuButtonStyle}>
                      <Link href="/dosen/jadwal">
                        <Calendar className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Jadwal</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Grup Penilaian Dosen */}
            <SidebarGroup>
              {!isCollapsed && (
                <SidebarGroupLabel className="px-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
                  Penilaian
                </SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/dosen/tugas'} tooltip="Tugas" className={menuButtonStyle}>
                      <Link href="/dosen/tugas">
                        <ClipboardList className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Tugas</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/dosen/praktikum'} tooltip="Praktikum" className={menuButtonStyle}>
                      <Link href="/dosen/praktikum">
                        <Beaker className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Praktikum</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Grup Pembimbing Akademik */}
            <SidebarGroup>
              {!isCollapsed && (
                <SidebarGroupLabel className="px-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
                  Pembimbing Akademik
                </SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/dosen/pa'} tooltip="Menu PA" className={menuButtonStyle}>
                      <Link href="#">
                        <UserCheck2 className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Menu PA</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </>
        )}

        {/* ==========================================
            KHUSUS ROLE ADMIN
            ========================================== */}
        {user?.role === 'admin' && (
          <>
            {/* Master Data Management */}
            <SidebarGroup>
              {!isCollapsed && (
                <SidebarGroupLabel className="px-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
                  Master Data
                </SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/mahasiswa'} tooltip="Mahasiswa" className={menuButtonStyle}>
                      <Link href="/mahasiswa">
                        <User className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Mahasiswa</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/dosen'} tooltip="Dosen" className={menuButtonStyle}>
                      <Link href="/dosen">
                        <UserCheck2 className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Dosen</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/employee'} tooltip="Employee/Pegawai" className={menuButtonStyle}>
                      <Link href="/employee">
                        <IdCard className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Employee</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/classes'} tooltip="Kelas" className={menuButtonStyle}>
                      <Link href="/classes">
                        <Presentation className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Kelas</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/mata-kuliah'} tooltip="Mata Kuliah" className={menuButtonStyle}>
                      <Link href="/mata-kuliah">
                        <BookDashed className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Mata Kuliah</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/assign-lecturer'} tooltip="Assign Lecturer" className={menuButtonStyle}>
                      <Link href="/assign-lecturer">
                        <ArrowRightLeft className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Assign Lecturer</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Akademik & Perkuliahan */}
            <SidebarGroup>
              {!isCollapsed && (
                <SidebarGroupLabel className="px-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
                  Akademik & Perkuliahan
                </SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname.startsWith('/perkuliahan')} tooltip="Perkuliahan" className={menuButtonStyle}>
                      <Link href="/perkuliahan/jadwal">
                        <Calendar className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Perkuliahan</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname.startsWith('/akademik')} tooltip="Akademik" className={menuButtonStyle}>
                      <Link href="/akademik/krs">
                        <GraduationCap className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Akademik</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/study-plan-card'} tooltip="Study Plan Card" className={menuButtonStyle}>
                      <Link href="/study-plan-card">
                        <IdCard className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Study Plan Card</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/blok'} tooltip="Blok" className={menuButtonStyle}>
                      <Link href="/blok">
                        <List className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Blok</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/penilaian'} tooltip="Penilaian" className={menuButtonStyle}>
                      <Link href="/penilaian/tugas">
                        <ClipboardList className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Penilaian</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Layanan & Fasilitas */}
            <SidebarGroup>
              {!isCollapsed && (
                <SidebarGroupLabel className="px-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
                  Layanan & Fasilitas
                </SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  <Collapsible asChild defaultOpen className="group/collapsible">
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton
                          tooltip="Layanan"
                          className={cn(
                            "h-11 rounded-xl text-slate-500 hover:bg-slate-50 data-[state=open]:bg-slate-50 data-[active=true]:bg-indigo-600 data-[active=true]:text-white data-[active=true]:shadow-md transition-all duration-300",
                            isCollapsed && "h-10 w-10 p-0 justify-center mx-auto",
                          )}
                        >
                          <Activity className={cn(isCollapsed && "size-5")} />
                          {!isCollapsed && <span>Layanan</span>}
                          {!isCollapsed && (
                            <ChevronRight className="ml-auto opacity-50 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                          )}
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent className="data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up overflow-hidden">
                        <SidebarMenuSub className="mr-0 pr-0">
                          {[
                            {
                              title: "Izin",
                              url: "/layanan/izin",
                              isActive: pathname === "/layanan/izin",
                            },
                            {
                              title: "Beasiswa",
                              url: "/layanan/beasiswa",
                              isActive: pathname === "/layanan/beasiswa",
                            },
                            {
                              title: "Pengajuan UKT",
                              url: "/layanan/ukt",
                              isActive: pathname === "/layanan/ukt",
                            },
                            {
                              title: "Pengembalian UKT",
                              url: "/layanan/pengembalian-ukt",
                              isActive: pathname === "/layanan/pengembalian-ukt",
                            },
                            {
                              title: "Keterangan Masih Kuliah",
                              url: "/layanan/keterangan-masih-kuliah",
                              isActive: pathname.startsWith("/layanan/keterangan-masih-kuliah"),
                            },
                            {
                              title: "Surat Rekomendasi / Delegasi",
                              url: "/layanan/surat-rekomendasi-delegasi",
                              isActive: pathname.startsWith("/layanan/surat-rekomendasi-delegasi"),
                            },
                            {
                              title: "Kredit Poin Mahasiswa",
                              url: "/layanan/kredit-poin-mahasiswa",
                              isActive: pathname === "/layanan/kredit-poin-mahasiswa",
                            },
                            {
                              title: "Transkrip Sementara",
                              url: "/transkrip-nilai-sementara",
                              isActive: pathname === "/transkrip-nilai-sementara",
                            },
                          ].map((item) => (
                            <SidebarMenuSubItem key={item.title}>
                              <SidebarMenuSubButton
                                asChild
                                isActive={item.isActive}
                                className={cn(
                                  "h-9 rounded-lg text-slate-500 hover:bg-slate-50 data-[active=true]:bg-indigo-50 data-[active=true]:text-indigo-600 font-medium transition-all duration-200",
                                )}
                              >
                                <Link href={item.url}>
                                  <span>{item.title}</span>
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </SidebarMenuItem>
                  </Collapsible>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/library'} tooltip="Library" className={menuButtonStyle}>
                      <Link href="/library">
                        <BookCheck className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Library</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/kegiatan'} tooltip="Kegiatan" className={menuButtonStyle}>
                      <Link href="/kegiatan">
                        <Bell className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Kegiatan</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Tugas Akhir */}
            <SidebarGroup>
              {!isCollapsed && (
                <SidebarGroupLabel className="px-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
                  Tugas Akhir
                </SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname.startsWith('/tugas-akhir')} tooltip="Tugas Akhir" className={menuButtonStyle}>
                      <Link href="/tugas-akhir/biodata">
                        <FileText className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Tugas Akhir</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/thesis-advisor'} tooltip="Thesis Advisor" className={menuButtonStyle}>
                      <Link href="/thesis-advisor">
                        <UserCheck2 className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Thesis Advisor</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/thesis-supervision'} tooltip="Thesis Supervision" className={menuButtonStyle}>
                      <Link href="/thesis-supervision">
                        <ClipboardList className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Thesis Supervision</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Lainnya */}
            <SidebarGroup>
              {!isCollapsed && (
                <SidebarGroupLabel className="px-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
                  Menu Lainnya
                </SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/e-learning'} tooltip="E-Learning" className={menuButtonStyle}>
                      <Link href="/e-learning">
                        <Presentation className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>E-Learning</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/pembimbing-akademik'} tooltip="Pembimbing Akademik" className={menuButtonStyle}>
                      <Link href="/pembimbing-akademik">
                        <User className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>PA Menu</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/ko-asistensi'} tooltip="Ko-Asistensi" className={menuButtonStyle}>
                      <Link href="/ko-asistensi">
                        <Activity className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Ko-Asistensi</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/scores'} tooltip="Scores" className={menuButtonStyle}>
                      <Link href="/scores">
                        <Scroll className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Scores</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/sertifikat'} tooltip="Sertifikat" className={menuButtonStyle}>
                      <Link href="/sertifikat">
                        <Award className={cn(isCollapsed && 'size-5')} />
                        {!isCollapsed && <span>Sertifikat</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Components */}
            <SidebarGroup>
              <SidebarGroupLabel className="px-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
                Components
              </SidebarGroupLabel>
              <SidebarMenu>
                <Collapsible asChild defaultOpen className="group/collapsible">
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton
                        tooltip="UI Components"
                        className={cn(
                          "h-11 rounded-xl text-slate-500 hover:bg-slate-50 data-[state=open]:bg-slate-50 data-[active=true]:bg-indigo-600 data-[active=true]:text-white data-[active=true]:shadow-md transition-all duration-300",
                          isCollapsed && "h-10 w-10 p-0 justify-center mx-auto",
                        )}
                      >
                        <Box className={cn(isCollapsed && "size-5")} />
                        {!isCollapsed && <span>UI Components</span>}
                        {!isCollapsed && (
                          <ChevronRight className="ml-auto opacity-50 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                        )}
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up overflow-hidden">
                      <SidebarMenuSub className="mr-0 pr-0">
                        {[
                          {
                            title: "Tables",
                            url: "/components-ui/tables",
                          },
                          {
                            title: "Buttons",
                            url: "/components-ui/buttons",
                          },
                          {
                            title: "Modals",
                            url: "/components-ui/modals",
                          },
                          {
                            title: "Forms",
                            url: "/components-ui/forms",
                          },
                          {
                            title: "Icons",
                            url: "/components-ui/icons",
                          },
                          {
                            title: "Loaders",
                            url: "/components-ui/loaders",
                          },
                        ].map((item) => (
                          <SidebarMenuSubItem key={item.title}>
                            <SidebarMenuSubButton
                              asChild
                              isActive={pathname === item.url}
                              className={cn(
                                "h-9 rounded-lg text-slate-500 hover:bg-slate-50 data-[active=true]:bg-indigo-50 data-[active=true]:text-indigo-600 font-medium transition-all duration-200",
                              )}
                            >
                              <Link href={item.url}>
                                <span>{item.title}</span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              </SidebarMenu>
            </SidebarGroup>
          </>
        )}
      </SidebarContent>

      <SidebarFooter
        className={cn('p-4 gap-4', isCollapsed && 'p-0 py-4 gap-0')}
      >
        {!isCollapsed && (
          <div className="bg-slate-50 p-4 rounded-2xl relative overflow-hidden group border border-slate-100 animate-in zoom-in duration-500">
            <div className="absolute top-2 right-2 flex flex-col gap-0.5">
              <div className="w-1 h-1 bg-slate-300 rounded-full" />
              <div className="w-1 h-1 bg-slate-300 rounded-full" />
              <div className="w-1 h-1 bg-slate-300 rounded-full" />
            </div>
            <Badge
              variant="secondary"
              className="bg-yellow-400/10 text-yellow-600 border-none text-[10px] mb-2 font-semibold px-2 py-0"
            >
              PRO
            </Badge>
            <h4 className="text-sm font-semibold text-slate-800">Ssst!</h4>
            <p className="text-[11px] text-slate-500 mb-4 leading-tight">
              langganan Anda akan segera berakhir
            </p>
            <div className="flex gap-2">
              <Button
                size="sm"
                className="bg-indigo-600 hover:bg-indigo-700 text-[10px] h-7 flex-1 font-semibold rounded-lg shadow-sm"
              >
                Perpanjang
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-[10px] h-7 flex-1 font-semibold rounded-lg bg-white border-slate-200"
              >
                Batal
              </Button>
            </div>
          </div>
        )}
        <div
          className={cn(
            'flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group',
            isCollapsed && 'p-2 justify-center',
          )}
        >
          <Link
            href="/profile"
            className={cn(
              'flex items-center gap-3 transition-all',
              isCollapsed && 'gap-0',
            )}
          >
            <Avatar
              className={cn(
                'border-2 border-white ring-1 ring-slate-100 shadow-sm transition-transform group-hover:scale-110 group-hover:ring-indigo-200',
                isCollapsed ? 'h-10 w-10' : 'h-10 w-10',
              )}
            >
              <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Lukmon" />
              <AvatarFallback>LO</AvatarFallback>
            </Avatar>
            {!isCollapsed && (
              <div className="animate-in fade-in slide-in-from-left-2 duration-500">
                <p className="text-xs font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                  {user?.name || 'User'}
                </p>
                <p className="text-[10px] text-slate-400 font-medium capitalize">
                  {user?.role || 'Role'}
                </p>
              </div>
            )}
          </Link>
          {!isCollapsed && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-slate-400 hover:text-red-500 hover:bg-red-50"
              onClick={handleLogout}
            >
              <LogOut size={16} />
            </Button>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
