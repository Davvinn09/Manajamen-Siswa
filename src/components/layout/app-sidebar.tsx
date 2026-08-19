"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calendar,
  Home,
  Inbox,
  Search,
  Settings,
  LucideIcon,
  Mail,
} from "lucide-react";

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
];

export function AppSidebar() {
  const pathname = usePathname();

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
        {/* Tempat untuk profil pengguna atau tombol logout */}
      </SidebarFooter>
    </Sidebar>
  );
}
