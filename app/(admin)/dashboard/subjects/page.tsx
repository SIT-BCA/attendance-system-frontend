"use client";

import { useState } from "react";
import { subjectsData, Subject } from "../../../data/subjects";

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>(subjectsData);
  const [subjectName, setSubjectName] = useState("");
  const [semesterId, setSemesterId] = useState<number>(1);

  const addSubject = () => {
    if (!subjectName.trim()) return;

    setSubjects([
      ...subjects,
      {
        id: Date.now(),
        name: subjectName,
        semesterId,
      },
    ]);

    setSubjectName("");
  };

  const deleteSubject = (id: number) => {
    setSubjects(subjects.filter((s) => s.id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Subjects</h1>

      {/* Add Subject */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Subject name"
          value={subjectName}
          onChange={(e) => setSubjectName(e.target.value)}
          className="border p-2 rounded w-60"
        />

        <select
          value={semesterId}
          onChange={(e) => setSemesterId(Number(e.target.value))}
          className="border p-2 rounded"
        >
          <option value={1}>Semester 1</option>
          <option value={2}>Semester 2</option>
          <option value={3}>Semester 3</option>
        </select>

        <button
          onClick={addSubject}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      {/* Subject List */}
      <ul className="space-y-2">
        {subjects.map((subject) => (
          <li
            key={subject.id}
            className="flex justify-between items-center bg-white p-3 rounded shadow"
          >
            <span>
              {subject.name}{" "}
              <span className="text-sm text-gray-500">
                (Semester {subject.semesterId})
              </span>
            </span>

            <button
              onClick={() => deleteSubject(subject.id)}
              className="text-red-600"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
