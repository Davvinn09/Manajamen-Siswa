"use client";

import { usePathname } from "next/navigation";
import AppLayout from "./AppLayout";

export default function ClientLayout({children}: {children: React.ReactNode}) {
  const pathname = usePathname();

  const useLayoutPaths = [
    "/dashboard",
    "/dashboard/siswa",
    "/dashboard/kelas",
    "/dashboard/pelanggaran"
  ];

  // Path tanpa layout
  const noLayoutPaths = [
    "/auth/login",
    "/auth/register"
  ];

  return (
    <AppLayout>
      {children}
    </AppLayout>
  );
}
