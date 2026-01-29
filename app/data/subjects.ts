export type Subject = {
  id: number;
  name: string;
  semesterId: number;
};

export const subjectsData: Subject[] = [
  { id: 1, name: "Mathematics", semesterId: 1 },
  { id: 2, name: "Physics", semesterId: 1 },
  { id: 3, name: "Data Structures", semesterId: 2 },
  { id: 4, name: "Operating Systems", semesterId: 3 },
];
