// data/notifications.ts

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: "info" | "warning" | "success";
  createdAt: string;
  read: boolean;
}

export const notifications: Notification[] = [
  {
    id: 1,
    title: "New Batch Created",
    message: "MCA 2024–26 batch has been added successfully.",
    type: "success",
    createdAt: "2024-03-01 10:30 AM",
    read: false,
  },
  {
    id: 2,
    title: "Attendance Pending",
    message: "Attendance for BCA Sem 2 is not marked.",
    type: "warning",
    createdAt: "2024-03-02 09:00 AM",
    read: false,
  },
  {
    id: 3,
    title: "Report Generated",
    message: "Monthly attendance report is ready.",
    type: "info",
    createdAt: "2024-02-28 04:15 PM",
    read: true,
  },
];
