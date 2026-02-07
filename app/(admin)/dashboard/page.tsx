import StatCard from "@/components/StatCard";
import { Users, BookOpen, ClipboardList, Calendar } from "lucide-react";

export default function DashboardPage() {
  return (
    <main className="flex-1 p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-2">Dashboard</h1>
      <p className="text-gray-600 mb-6">
        Attendance Management System
      </p>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value={320}
          icon={<Users />}
        />
        <StatCard
          title="Programs"
          value={12}
          icon={<BookOpen />}
        />
        <StatCard
          title="Batches"
          value={24}
          icon={<ClipboardList />}
        />
        <StatCard
          title="Semesters"
          value={8}
          icon={<Calendar />}
        />
      </div>
    </main>
  );
}
