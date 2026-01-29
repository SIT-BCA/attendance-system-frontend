export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="h-14 bg-white border-b flex items-center px-6">
        Teacher Panel
      </header>
      <main className="p-6">{children}</main>
    </div>
  );
}
