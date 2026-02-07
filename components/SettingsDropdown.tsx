"use client";

import { useState } from "react";

export default function SettingsDropdown() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-lg hover:bg-gray-100"
      >
        ⚙️
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-52 bg-white border rounded-lg shadow-lg z-50">
          <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
            General Settings
          </button>
          <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
            Attendance Rules
          </button>
          <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
            Academic Year
          </button>
          <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
            System Preferences
          </button>
        </div>
      )}
    </div>
  );
}
