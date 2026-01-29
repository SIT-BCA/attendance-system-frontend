"use client";

import { reportsData, Report } from "../../../data/reports";

export default function ReportsPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Attendance Reports</h1>

      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3 border">Student</th>
              <th className="p-3 border">Subject</th>
              <th className="p-3 border">Attendance %</th>
              <th className="p-3 border">Status</th>
            </tr>
          </thead>

          <tbody>
            {reportsData.map((report) => (
              <tr key={report.id}>
                <td className="p-3 border">{report.studentName}</td>
                <td className="p-3 border">{report.subject}</td>
                <td className="p-3 border">{report.attendance}%</td>
                <td className="p-3 border">
                  <span
                    className={`px-3 py-1 rounded text-white text-sm ${
                      report.attendance >= 75
                        ? "bg-green-600"
                        : "bg-red-600"
                    }`}
                  >
                    {report.attendance >= 75 ? "Eligible" : "Shortage"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
