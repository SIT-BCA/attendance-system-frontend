"use client";

import { useState } from "react";
import { students } from "../../../data/students";

export default function StudentsPage() {
  const [department, setDepartment] = useState("");
  const [batch, setBatch] = useState("");
  const [rollNo, setRollNo] = useState("");

  const filteredStudents = students.filter((student) => {
    return (
      (department === "" || student.department === department) &&
      (batch === "" || student.batch === batch) &&
      (rollNo === "" ||
        student.rollNo.toLowerCase().includes(rollNo.toLowerCase()))
    );
  });

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Students</h1>

      {/* FILTER SECTION */}
      <div className="bg-white p-4 rounded-xl shadow">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Department */}
          <select
            value={department}
            onChange={(e) => {
              setDepartment(e.target.value);
              setBatch("");
            }}
            className="border rounded-lg px-3 py-2"
          >
            <option value="">Select Department</option>
            <option value="MCA">MCA</option>
            <option value="BCA">BCA</option>
          </select>

          {/* Batch */}
          <select
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            className="border rounded-lg px-3 py-2"
          >
            <option value="">Select Batch</option>
            {department === "MCA" && (
              <>
                <option value="MCA 2023-25">MCA 2023-25</option>
                <option value="MCA 2022-24">MCA 2022-24</option>
              </>
            )}
            {department === "BCA" && (
              <>
                <option value="BCA 2023-26">BCA 2023-26</option>
                <option value="BCA 2022-25">BCA 2022-25</option>
              </>
            )}
          </select>

          {/* Roll Number */}
          <input
            type="text"
            placeholder="Enter Roll Number"
            value={rollNo}
            onChange={(e) => setRollNo(e.target.value)}
            className="border rounded-lg px-3 py-2"
          />

          {/* Search Button (optional, filtering is live) */}
          <button className="bg-blue-600 text-white rounded-lg px-4 py-2">
            Search
          </button>
        </div>
      </div>

      {/* RESULT TABLE */}
      <div className="bg-white rounded-xl shadow">
        <table className="w-full text-sm">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="p-4 text-left">Roll No</th>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Department</th>
              <th className="p-4 text-left">Batch</th>
              <th className="p-4 text-left">Attendance %</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id} className="border-b">
                  <td className="p-4">{student.rollNo}</td>
                  <td className="p-4">{student.name}</td>
                  <td className="p-4">{student.department}</td>
                  <td className="p-4">{student.batch}</td>
                  <td className="p-4">{student.attendance}%</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="p-6 text-center text-gray-500">
                  No student found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
