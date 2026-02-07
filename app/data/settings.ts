// data/settings.ts

export interface SettingItem {
  id: number;
  key: string;
  label: string;
  description: string;
  enabled: boolean;
}

export const systemSettings: SettingItem[] = [
  {
    id: 1,
    key: "attendance_edit",
    label: "Allow Attendance Editing",
    description: "Allow teachers to edit attendance after submission",
    enabled: true,
  },
  {
    id: 2,
    key: "auto_lock",
    label: "Auto Lock Attendance",
    description: "Automatically lock attendance after 24 hours",
    enabled: false,
  },
  {
    id: 3,
    key: "notifications",
    label: "Enable Notifications",
    description: "Enable system notifications for admins",
    enabled: true,
  },
];
