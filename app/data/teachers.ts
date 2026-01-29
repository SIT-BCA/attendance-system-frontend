export type Teacher = {
  id: number;
  name: string;
  subject: string;
};

export const teachersData: Teacher[] = [
  { id: 1, name: "Dr. Sharma", subject: "Mathematics" },
  { id: 2, name: "Prof. Verma", subject: "Physics" },
  { id: 3, name: "Ms. Gupta", subject: "Data Structures" },
  { id: 4, name: "Mr. Khan", subject: "Operating Systems" },
];
