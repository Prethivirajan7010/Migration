import { Bell, CircleDollarSign, LogOut, Shield, UserCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { clearSession, getSession } from "../../lib/session";
import type { UserSession } from "../../types/app";

export function TopBar() {
  const navigate = useNavigate();
  const session = getSession<UserSession>();

  return (
    <header className="flex flex-col gap-4 border-b border-slate-200/80 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-700">Migration support system</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-slate-950">Migration Works Portal</h1>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-200 hover:bg-brand-50">
          <Bell className="h-4 w-4" />
          Bill Notifications
        </button>
        <button className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-200 hover:bg-brand-50">
          <CircleDollarSign className="h-4 w-4" />
          Premium Billing
        </button>
        <div className="inline-flex items-center gap-2 rounded-2xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-700 shadow-sm">
          <Shield className="h-4 w-4" />
          {(session?.role || "guest").toUpperCase()}
        </div>
        <div className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-sm">
          <UserCircle2 className="h-4 w-4" />
          {session?.name || "Admin Profile"}
        </div>
        <button
          onClick={() => {
            clearSession();
            navigate("/login");
          }}
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </header>
  );
}
