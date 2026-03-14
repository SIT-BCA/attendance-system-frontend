"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  CalendarDays,
  Layers,
  Users,
  FileText,
  Boxes,
  UserCheck,
} from "lucide-react";
import {useSelectedProgram} from "@/app/lib/store/selected_program_store";

const menu = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, showAlways: true },
  { name: "Programs", href: "/dashboard/programs", icon: BookOpen, showAlways: true},
  { name: "Semesters", href: "/dashboard/semesters", icon: CalendarDays },
  { name: "Subjects", href: "/dashboard/subjects", icon: Layers },
  { name: "Teachers", href: "/dashboard/teachers", icon: Users },
  { name: "Reports", href: "/dashboard/reports", icon: FileText },
  { name: "Batches", href: "/dashboard/batches", icon: Boxes },
  { name: "Students", href: "/dashboard/students", icon: UserCheck },
];

export default function Sidebar() {
  const pathname = usePathname();
  const selectedProgram = useSelectedProgram((state) => state.selectedProgram);

  return (
    <aside className="w-64 min-h-screen bg-white border-r px-5 py-6">
      {/* LOGO */}
      <div className="flex items-center gap-3 mb-10">
        <div className="w-9 h-9 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold">
          A
        </div>
        <div>
          <h1 className="font-semibold text-sm">Attendance Pro</h1>
          <p className="text-xs text-gray-500">Admin Panel</p>
        </div>
      </div>

      {/* MENU */}
      <nav className="space-y-1">
        {menu.map((item) => {
          const Icon = item.icon;

          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);

          if (!item.showAlways && !selectedProgram) {
              return undefined;
          }

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition
                ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
                }
              `}
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

    
    </aside>
  );
}
