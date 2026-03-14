"use client";

import { Search, Bell, Settings } from "lucide-react";
import { usePathname } from "next/navigation";
import {useSelectedProgram} from "@/app/lib/store/selected_program_store";
import ProgramSelector from "@/components/ProgramSelector";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard Overview",
  "/dashboard/programs": "Programs",
  "/dashboard/semesters": "Semesters",
  "/dashboard/subjects": "Subjects",
  "/dashboard/teachers": "Teachers",
  "/dashboard/reports": "Reports",
};

export default function Topbar() {
  const pathname = usePathname();

  const title = pageTitles[pathname] || "Admin Panel";

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      {/* LEFT */}
      <div className="flex items-center gap-6">
        <h1 className="text-lg font-semibold text-gray-800">
          {title}
        </h1>

        {/* SEARCH */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder={`Search ${title.toLowerCase()}...`}
            className="pl-9 pr-4 py-2 w-80 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
          <ProgramSelector/>
        <button className="p-2 rounded-lg hover:bg-gray-100">
          <Bell className="w-5 h-5 text-gray-600" />
        </button>

        <button className="p-2 rounded-lg hover:bg-gray-100">
          <Settings className="w-5 h-5 text-gray-600" />
        </button>

        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
            A
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium">Admin User</p>
            <p className="text-xs text-gray-500">Super Admin</p>
          </div>6
        </div>
      </div>
    </header>
  );
}
