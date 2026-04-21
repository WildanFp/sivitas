"use client";

import { usePathname } from "next/navigation";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { DashboardTopbar } from "@/components/dashboard-topbar";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { AuthProvider } from "@/hooks/useAuth";

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPublicPage = pathname === "/login" || pathname === "/";

  if (isPublicPage) {
    return <AuthProvider>{children}</AuthProvider>;
  }

  return (
    <QueryProvider>
      <AuthProvider>
        <SidebarProvider>
          <div className="flex min-h-screen w-full bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
            <DashboardSidebar />
            <SidebarInset className="flex flex-col bg-transparent overflow-hidden h-screen">
              <DashboardTopbar />
              <main className="flex-1 overflow-y-auto w-full">{children}</main>
            </SidebarInset>
          </div>
        </SidebarProvider>
      </AuthProvider>
    </QueryProvider>
  );
}
