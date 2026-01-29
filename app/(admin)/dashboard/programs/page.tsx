"use client";

import { useState } from "react";
import { programsData, Program } from "../../../data/programs";


export default function ProgramsPage() {
  const [programs, setPrograms] = useState<Program[]>(programsData);
  const [programName, setProgramName] = useState("");

  const addProgram = () => {
    if (!programName.trim()) return;

    const newProgram: Program = {
      id: Date.now(),
      name: programName,
    };

    setPrograms([...programs, newProgram]);
    setProgramName("");
  };

  const deleteProgram = (id: number) => {
    setPrograms(programs.filter((p) => p.id !== id));
  };

  return (
  <div className="space-y-6">
    {/* Header */}
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-bold">Programs</h1>

      <button
        onClick={addProgram}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        + Add Program
      </button>
    </div>

    {/* Input */}
    <div className="bg-white p-4 rounded shadow flex gap-3 w-full max-w-xl">
      <input
        type="text"
        placeholder="Program name"
        value={programName}
        onChange={(e) => setProgramName(e.target.value)}
        className="border p-2 rounded flex-1"
      />
      <button
        onClick={addProgram}
        className="bg-green-600 text-white px-4 rounded"
      >
        Save
      </button>
    </div>

    {/* Programs Table */}
    <div className="bg-white rounded shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="text-left p-3 border-b">Program Name</th>
            <th className="text-center p-3 border-b">Action</th>
          </tr>
        </thead>
        <tbody>
          {programs.map((program) => (
            <tr key={program.id} className="hover:bg-gray-50">
              <td className="p-3 border-b">{program.name}</td>
              <td className="p-3 border-b text-center">
                <button
                  onClick={() => deleteProgram(program.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {programs.length === 0 && (
            <tr>
              <td colSpan={2} className="p-6 text-center text-gray-500">
                No programs added yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);
}

