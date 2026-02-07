"use client";

import { useState } from "react";
import { batches } from  "../../../data/batches";

export default function BatchesPage() {
  const [department, setDepartment] = useState("");

  const filteredBatches = batches.filter(
    (batch) =>
      department === "" || batch.department === department
  );

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Batches</h1>

      {/* FILTER SECTION */}
      <div className="bg-white p-4 rounded-xl shadow">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Department Filter */}
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="border rounded-lg px-3 py-2 w-full md:w-64"
          >
            <option value="">All Departments</option>
            <option value="MCA">MCA</option>
            <option value="BCA">BCA</option>
          </select>
        </div>
      </div>

      {/* BATCH TABLE */}
      <div className="bg-white rounded-xl shadow">
        <table className="w-full text-sm">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="p-4 text-left">Department</th>
              <th className="p-4 text-left">Batch</th>
              <th className="p-4 text-left">Duration</th>
              <th className="p-4 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredBatches.length > 0 ? (
              filteredBatches.map((batch) => (
                <tr key={batch.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">{batch.department}</td>
                  <td className="p-4 font-medium">{batch.batchName}</td>
                  <td className="p-4">{batch.duration}</td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        batch.status === "Present"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {batch.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="p-6 text-center text-gray-500"
                >
                  No batches found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
