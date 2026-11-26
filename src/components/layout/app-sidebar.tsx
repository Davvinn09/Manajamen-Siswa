"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Calendar,
  Home,
  Inbox,
  Search,
  Settings,
  LucideIcon,
  LogIn,
  LogOut,
  Mail,
  UserPlus,
  UserRound,
} from "lucide-react";

import { clearSession, getSession, type Session } from "@/lib/auth";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";

interface SidebarItem {
  title: string;
  url: string;
  icon: LucideIcon;
}

const items: SidebarItem[] = [
  {
    title: "Home",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Inbox",
    url: "/inbox",
    icon: Inbox,
  },
  {
    title: "Calendar",
    url: "/calendar",
    icon: Calendar,
  },
  {
    title: "Mail",
    url: "/Mail",
    icon: Mail,
  },
  {
    title: "Search",
    url: "/search",
    icon: Search,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
  {
    title: "Login",
    url: "/auth/login",
    icon: LogIn,
  },
  {
    title: "Register",
    url: "/auth/register",
    icon: UserPlus,
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [session, setSession] = React.useState<Session | null>(null);

  React.useEffect(() => {
    setSession(getSession());
  }, []);

  const handleLogout = () => {
    clearSession();
    router.push("/auth/login");
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        {/* Header: Menyejajarkan Logo 'M' dan Judul Aplikasi */}
        {/* 'items-center' memastikan keduanya sejajar secara vertikal di tengah */}
        <div className="flex items-center gap-2.5 px-3 py-2 font-semibold">
          <div className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground text-sm font-bold shadow-sm">
            M
          </div>
          {/* Tambahkan `leading-tight` untuk menjaga line-height tetap ringkas */}
          <span className="truncate leading-tight">Manajemen Siswa</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Aplikasi</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const isActive = pathname === item.url;

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton isActive={isActive} tooltip={item.title}>
                      <Link
                        href={item.url}
                        className="flex w-full items-center gap-3"
                      >
                        {/* Ikon: Berikan ukuran yang pasti dan set align-middle */}
                        <item.icon className="size-4.5 align-middle text-muted-foreground/90 group-data-[active=true]:text-primary" />

                        {/* Teks: Set line-height agar sama dengan tinggi ikon untuk perataan visual terbaik */}
                        {/* 'font-normal' atau 'font-medium' untuk Poppins agar terlihat elegan */}
                        <span className="truncate font-medium text-sm leading-[1.125rem]">
                          {item.title}
                        </span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center gap-2 overflow-hidden px-2 py-1.5 group-data-[collapsible=icon]:hidden">
              <UserRound className="size-4 shrink-0 text-muted-foreground" />
              <span className="truncate text-sm text-muted-foreground">
                {session?.email ?? "Guest"}
              </span>
            </div>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleLogout} tooltip="Logout">
              <LogOut className="size-4.5 align-middle text-muted-foreground/90" />
              <span className="truncate font-medium text-sm leading-[1.125rem]">
                Logout
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
