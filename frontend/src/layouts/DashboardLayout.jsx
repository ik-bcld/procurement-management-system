import { Outlet } from 'react-router-dom';

// TODO: Implement dashboard layout with sidebar navigation
export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="px-4 py-3">
          <h1 className="text-lg font-semibold">Procurement System</h1>
        </div>
      </nav>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}
