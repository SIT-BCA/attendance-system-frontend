"use client";

import { useState } from "react";
import { teachersData, Teacher } from "../../../data/teachers";

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>(teachersData);
  const [teacherName, setTeacherName] = useState("");
  const [subject, setSubject] = useState("");

  const addTeacher = () => {
    if (!teacherName.trim() || !subject.trim()) return;

    setTeachers([
      ...teachers,
      {
        id: Date.now(),
        name: teacherName,
        subject,
      },
    ]);

    setTeacherName("");
    setSubject("");
  };

  const deleteTeacher = (id: number) => {
    setTeachers(teachers.filter((t) => t.id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Teachers</h1>

      {/* Add Teacher */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Teacher name"
          value={teacherName}
          onChange={(e) => setTeacherName(e.target.value)}
          className="border p-2 rounded w-56"
        />

        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="border p-2 rounded w-56"
        />

        <button
          onClick={addTeacher}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      {/* Teachers List */}
      <ul className="space-y-2">
        {teachers.map((teacher) => (
          <li
            key={teacher.id}
            className="flex justify-between items-center bg-white p-3 rounded shadow"
          >
            <span>
              {teacher.name}{" "}
              <span className="text-sm text-gray-500">
                ({teacher.subject})
              </span>
            </span>

            <button
              onClick={() => deleteTeacher(teacher.id)}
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
