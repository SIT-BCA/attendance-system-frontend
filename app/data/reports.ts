export type Report = {
  id: number;
  studentName: string;
  subject: string;
  attendance: number; // %
};

export const reportsData: Report[] = [
  { id: 1, studentName: "Aman Kumar", subject: "Maths", attendance: 92 },
  { id: 2, studentName: "Riya Sharma", subject: "Physics", attendance: 85 },
  { id: 3, studentName: "Neha Singh", subject: "Data Structures", attendance: 78 },
  { id: 4, studentName: "Rahul Verma", subject: "Operating Systems", attendance: 88 },
];
