// data/students.ts

export interface Student {
  id: string;
  rollNo: string;
  name: string;
  department: string; // MCA, BCA
  batch: string;      // MCA 2023-25, BCA 2022-25
  attendance: number;
}

export const students: Student[] = [
  {
    id: "1",
    rollNo: "MCA23001",
    name: "Amit Kumar",
    department: "MCA",
    batch: "MCA 2023-25",
    attendance: 82,
  },
  {
    id: "2",
    rollNo: "MCA22012",
    name: "Neha Singh",
    department: "MCA",
    batch: "MCA 2022-24",
    attendance: 68,
  },
  {
    id: "3",
    rollNo: "BCA23007",
    name: "Rohit Sharma",
    department: "BCA",
    batch: "BCA 2023-26",
    attendance: 76,
  },
];
