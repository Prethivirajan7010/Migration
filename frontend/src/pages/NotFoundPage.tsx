import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-app-gradient px-4">
      <div className="rounded-[32px] border border-white/70 bg-white/85 p-10 text-center shadow-soft">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-700">404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-slate-950">Page not found</h1>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          The page you requested does not exist in the current workflow.
        </p>
        <Link
          to="/login"
          className="mt-6 inline-flex rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
        >
          Back to Login
        </Link>
      </div>
    </div>
  );
}
