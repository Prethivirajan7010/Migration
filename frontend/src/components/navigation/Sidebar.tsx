import { Building2, BriefcaseBusiness, LayoutDashboard, MapPinned, Users, WalletCards } from "lucide-react";
import { NavLink } from "react-router-dom";
import { navigationItems } from "../../config/navigation";

const iconMap = {
  dashboard: LayoutDashboard,
  people: Users,
  managers: Building2,
  jobs: BriefcaseBusiness,
  locations: MapPinned,
  salary: WalletCards
};

export function Sidebar() {
  return (
    <aside className="rounded-[32px] border border-white/70 bg-white/80 p-5 shadow-soft backdrop-blur">
      <div className="rounded-[28px] bg-[linear-gradient(160deg,#fffdf8_0%,#f8f3e8_100%)] p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-700">Workspace</p>
        <h2 className="mt-3 font-display text-2xl font-semibold text-slate-900">Migration Works</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Enterprise-grade portal for migrant worker registration, placements, and local job operations.
        </p>
      </div>

      <nav className="mt-6 space-y-3">
        {navigationItems.map((item) => {
          const Icon = iconMap[item.key];

          return (
            <NavLink
              key={item.key}
              to={item.path}
              className={({ isActive }) =>
                [
                  "group flex items-start gap-4 rounded-[24px] border px-4 py-4 transition",
                  isActive
                    ? "border-brand-200 bg-brand-50 shadow-sm"
                    : "border-transparent bg-slate-50/80 hover:border-brand-100 hover:bg-white"
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className={[
                      "rounded-2xl p-3",
                      isActive ? "bg-brand-600 text-white" : "bg-white text-brand-700 group-hover:bg-brand-100"
                    ].join(" ")}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-500">{item.description}</p>
                  </div>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
