"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { AuthGuard } from "./auth-guard";

export default function AppLayout({children}: {children: React.ReactNode}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  if(pathname === '/auth/register' || pathname === '/auth/login') {
    return children;
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="md:pl-64">
          <Topbar onMenuClick={() => setSidebarOpen(true)} />
          {children}
        </div>
      </div>
    </AuthGuard>
  );
}
