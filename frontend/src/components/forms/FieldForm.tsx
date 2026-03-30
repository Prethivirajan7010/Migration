import { FormEvent, ReactNode } from "react";

type FieldFormProps = {
  title: string;
  description: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  submitLabel: string;
  children: ReactNode;
};

export function FieldForm({ title, description, onSubmit, submitLabel, children }: FieldFormProps) {
  return (
    <form onSubmit={onSubmit} className="rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-sm">
      <h3 className="font-display text-2xl font-semibold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">{children}</div>
      <button
        type="submit"
        className="mt-6 inline-flex rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        {submitLabel}
      </button>
    </form>
  );
}

export function FormField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span>
      {children}
    </label>
  );
}

export function inputClassName() {
  return "w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-300 focus:bg-white";
}
