import { Navigate, Outlet } from "react-router-dom";
import { Sidebar } from "../components/navigation/Sidebar";
import { TopBar } from "../components/navigation/TopBar";
import { getSession } from "../lib/session";
import type { UserSession } from "../types/app";

export function AppShell() {
  const session = getSession<UserSession>();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-app-gradient px-4 py-6 lg:px-6">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[320px_1fr]">
        <Sidebar />
        <section className="overflow-hidden rounded-[32px] border border-white/70 bg-white/70 shadow-soft backdrop-blur">
          <TopBar />
          <main className="space-y-8 p-6 lg:p-8">
            <Outlet />
          </main>
        </section>
      </div>
    </div>
  );
}
