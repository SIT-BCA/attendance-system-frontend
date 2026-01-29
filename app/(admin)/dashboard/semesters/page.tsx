"use client";

import { useState } from "react";
import { semestersData, Semester } from "../../../data/semesters";

export default function SemestersPage() {
  const [semesters, setSemesters] = useState<Semester[]>(semestersData);
  const [semesterName, setSemesterName] = useState("");

  const addSemester = () => {
    if (!semesterName.trim()) return;

    const newSemester: Semester = {
      id: Date.now(),
      name: semesterName,
    };

    setSemesters([...semesters, newSemester]);
    setSemesterName("");
  };

  const deleteSemester = (id: number) => {
    setSemesters(semesters.filter((s) => s.id !== id));
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Title */}
      <h1 className="text-2xl font-bold">Semesters</h1>

      {/* Add Semester */}
      <div className="flex gap-2 max-w-md">
        <input
          type="text"
          placeholder="Semester name (e.g. Semester 1)"
          value={semesterName}
          onChange={(e) => setSemesterName(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <button
          onClick={addSemester}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      {/* Semesters List */}
      <ul className="space-y-2 max-w-md">
        {semesters.map((semester) => (
          <li
            key={semester.id}
            className="flex justify-between items-center bg-white p-3 rounded shadow"
          >
            <span>{semester.name}</span>
            <button
              onClick={() => deleteSemester(semester.id)}
              className="text-red-600"
            >
              Delete
            </button>
          </li>
        ))}

        {semesters.length === 0 && (
          <li className="text-gray-500">No semesters added yet</li>
        )}
      </ul>
    </div>
  );
}
