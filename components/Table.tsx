"use client";

import { useState } from "react";
import { students } from "@/app/data/students";

type AttendanceMap = Record<number, "Present" | "Absent">;

export default function AttendanceTable() {
  const [attendance, setAttendance] = useState<AttendanceMap>({});

  const toggleStatus = (id: number) => {
    setAttendance((prev) => ({
      ...prev,
      [id]: prev[id] === "Present" ? "Absent" : "Present",
    }));
  };

  const handleSubmit = () => {
    console.log("Attendance Submitted:", attendance);
    alert("Attendance marked successfully ✅");
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-lg font-semibold mb-4">Mark Attendance</h2>

      <table className="w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Roll</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id} className="text-center">
              <td className="border p-2">{student.roll}</td>
              <td className="border p-2">{student.name}</td>
              <td className="border p-2">
                {attendance[student.id] || "Absent"}
              </td>
              <td className="border p-2">
                <button
                  onClick={() => toggleStatus(student.id)}
                  className={`px-3 py-1 rounded text-white ${
                    attendance[student.id] === "Present"
                      ? "bg-red-500"
                      : "bg-green-500"
                  }`}
                >
                  {attendance[student.id] === "Present"
                    ? "Mark Absent"
                    : "Mark Present"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        onClick={handleSubmit}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Submit Attendance
      </button>
    </div>
  );
}
