import { ArrowRight, Globe2, HardHat, ShieldCheck, Wrench } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ErrorState } from "../components/feedback/ErrorState";
import { saveSession } from "../lib/session";
import { useToast } from "../providers/ToastProvider";
import { api } from "../services/api";
import type { UserRole } from "../types/app";

const languages = ["English", "Tamil", "Hindi", "Telugu", "Kannada", "Malayalam"];
const roles: UserRole[] = ["admin", "manager", "operator"];

export function LoginPage() {
  const navigate = useNavigate();
  const { pushToast } = useToast();
  const [username, setUsername] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [language, setLanguage] = useState("English");
  const [role, setRole] = useState<UserRole>("admin");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submitLogin = async (loginType: "manual" | "google") => {
    try {
      setSubmitting(true);
      setError(null);
      const response = await api.login({ username: username.trim() || undefined, mobileNumber: mobileNumber.trim() || undefined, password, language, loginType, role });
      saveSession(response.user);
      pushToast(`Signed in as ${response.user.role.toUpperCase()}`, "success");
      navigate("/dashboard");
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : "Unable to login right now.";
      setError(message);
      pushToast(message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-app-gradient px-4 py-6 lg:px-6">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-7xl gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="relative overflow-hidden rounded-[36px] border border-white/70 bg-[linear-gradient(160deg,#fffefb_0%,#f6ecd9_52%,#eef5e9_100%)] p-8 shadow-soft lg:p-12">
          <div className="absolute -left-10 top-12 h-40 w-40 rounded-full bg-brand-100/70 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-emerald-100/70 blur-3xl" />
          <div className="relative flex h-full flex-col justify-between gap-10">
            <div><div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm"><HardHat className="h-4 w-4" />Local work access platform</div><h1 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-tight text-slate-950 lg:text-6xl">Migration Works Portal</h1><p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">A work-focused platform for migrant people to register fast, connect with trusted local jobs, and view opportunities by role, location, and salary.</p></div>
            <div className="grid gap-4 md:grid-cols-3"><div className="rounded-[28px] bg-white/80 p-5 shadow-sm backdrop-blur"><div className="inline-flex rounded-2xl bg-brand-50 p-3 text-brand-700"><HardHat className="h-5 w-5" /></div><p className="mt-4 text-lg font-semibold text-slate-900">Construction</p><p className="mt-2 text-sm leading-6 text-slate-600">Daily labor, helpers, loading and site support roles.</p></div><div className="rounded-[28px] bg-white/80 p-5 shadow-sm backdrop-blur"><div className="inline-flex rounded-2xl bg-emerald-50 p-3 text-emerald-700"><Wrench className="h-5 w-5" /></div><p className="mt-4 text-lg font-semibold text-slate-900">Factory Work</p><p className="mt-2 text-sm leading-6 text-slate-600">Packing, warehouse, machine support and shift-based jobs.</p></div><div className="rounded-[28px] bg-white/80 p-5 shadow-sm backdrop-blur"><div className="inline-flex rounded-2xl bg-sky-50 p-3 text-sky-700"><ShieldCheck className="h-5 w-5" /></div><p className="mt-4 text-lg font-semibold text-slate-900">Trusted Hiring</p><p className="mt-2 text-sm leading-6 text-slate-600">Managers, salaries and job locations in one verified flow.</p></div></div>
          </div>
        </section>
        <section className="flex items-center justify-center"><div className="w-full max-w-md rounded-[36px] border border-white/80 bg-white/90 p-8 shadow-soft backdrop-blur lg:p-10"><div className="inline-flex items-center rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">Sign in to continue</div><h2 className="mt-6 font-display text-3xl font-semibold text-slate-950">Login Card</h2><p className="mt-3 text-sm leading-7 text-slate-600">Access the worker placement dashboard with your stored account. Mock defaults: `admin/Admin@123`, `manager/Manager@123`, `operator/Operator@123`.</p><div className="mt-8 space-y-4"><label className="block"><span className="mb-2 block text-sm font-semibold text-slate-700">Username</span><input value={username} onChange={(event) => setUsername(event.target.value)} type="text" placeholder="Enter username" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-300 focus:bg-white" /></label><label className="block"><span className="mb-2 block text-sm font-semibold text-slate-700">Password</span><input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Enter password" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-300 focus:bg-white" /></label><label className="block"><span className="mb-2 block text-sm font-semibold text-slate-700">Mobile Number</span><input value={mobileNumber} onChange={(event) => setMobileNumber(event.target.value)} type="tel" placeholder="Optional mobile number" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-300 focus:bg-white" /></label><label className="block"><span className="mb-2 block text-sm font-semibold text-slate-700">Language Selection</span><select value={language} onChange={(event) => setLanguage(event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-300 focus:bg-white">{languages.map((item) => <option key={item}>{item}</option>)}</select></label><label className="block"><span className="mb-2 block text-sm font-semibold text-slate-700">Role</span><select value={role} onChange={(event) => setRole(event.target.value as UserRole)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-300 focus:bg-white">{roles.map((item) => <option key={item} value={item}>{item.toUpperCase()}</option>)}</select></label>{error ? <ErrorState message={error} /> : null}<button type="button" disabled={submitting} onClick={() => submitLogin("manual")} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60">{submitting ? "Signing in..." : "Continue to Dashboard"}<ArrowRight className="h-4 w-4" /></button><button type="button" disabled={submitting} onClick={() => submitLogin("google")} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-700 transition hover:border-brand-200 hover:bg-brand-50 disabled:opacity-60"><Globe2 className="h-4 w-4" />Continue with Google</button></div></div></section>
      </div>
    </div>
  );
}
