// data/batches.ts

export interface Batch {
  id: string;
  department: string; // MCA, BCA
  batchName: string;  // MCA 2023-25
  duration: string;
  status: "Present" | "Previous";
}

export const batches: Batch[] = [
  {
    id: "b1",
    department: "MCA",
    batchName: "MCA 2023-25",
    duration: "2023 - 2025",
    status: "Present",
  },
  {
    id: "b2",
    department: "MCA",
    batchName: "MCA 2022-24",
    duration: "2022 - 2024",
    status: "Previous",
  },
  {
    id: "b3",
    department: "BCA",
    batchName: "BCA 2023-26",
    duration: "2023 - 2026",
    status: "Present",
  },
  {
    id: "b4",
    department: "BCA",
    batchName: "BCA 2022-25",
    duration: "2022 - 2025",
    status: "Previous",
  },
];
