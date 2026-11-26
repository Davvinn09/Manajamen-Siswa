"use client";

import { Users, GraduationCap, TrendingUp, AlertTriangle } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import SiswaChart from "@/components/dashboard/SiswaChart";
import GenderRatioChart from "@/components/dashboard/GenderRatioChart";
import TrenPelanggaran from "@/components/dashboard/TrenPelanggaran";
import TingkatPelanggaran from "@/components/dashboard/TingkatPelanggaran";
import TopPelanggaran from "@/components/dashboard/TopPelanggaran";

const siswaPerKelas = [
  { nama_kelas: "XI RPL 1", laki_laki: 3, perempuan: 2 },
  { nama_kelas: "XI RPL 2", laki_laki: 2, perempuan: 1 },
  { nama_kelas: "XII RPL 1", laki_laki: 1, perempuan: 1 },
];

const genderRatio = [
  { name: "Laki-laki", value: 6 },
  { name: "Perempuan", value: 4 },
];

const trenPelanggaran = [
  { month: "2025-06", violations: 4, resolved: 0 },
  { month: "2025-07", violations: 4, resolved: 0 },
  { month: "2025-08", violations: 4, resolved: 0 },
  { month: "2025-09", violations: 4, resolved: 0 },
  { month: "2025-10", violations: 7, resolved: 2 },
  { month: "2025-11", violations: 0, resolved: 0 },
];

const tingkatPelanggaran = [
  { severity: "Ringan", count: 36, color: "#10b981" },
  { severity: "Sedang", count: 25, color: "#3b82f6" },
  { severity: "Berat", count: 8, color: "#ef4444" },
];

const topPelanggaran = [
  { name: "XI RPL 1", count: 36 },
  { name: "XI RPL 2", count: 21 },
  { name: "XII RPL 1", count: 12 },
];

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Ringkasan data manajemen siswa</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Siswa"
          value={10}
          icon={Users}
          color="blue"
          subtitle="Siswa aktif"
          badge="Aktif"
        />
        <StatCard
          title="Kelas"
          value={4}
          icon={GraduationCap}
          color="green"
          subtitle="Kelas aktif"
        />
        <StatCard
          title="Rata-rata/Kelas"
          value={3}
          icon={TrendingUp}
          color="orange"
          subtitle="Siswa per kelas"
        />
        <StatCard
          title="Pelanggaran"
          value={69}
          icon={AlertTriangle}
          color="red"
          subtitle="Total pelanggaran"
        />
      </div>

      <div className="space-y-6">
        <SiswaChart data={siswaPerKelas} />
        <GenderRatioChart data={genderRatio} />
        <TrenPelanggaran data={trenPelanggaran} />
        <TingkatPelanggaran data={tingkatPelanggaran} />
        <TopPelanggaran data={topPelanggaran} />
      </div>
    </div>
  );
}
