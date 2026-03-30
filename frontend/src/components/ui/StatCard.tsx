import type { StatCard as StatCardType } from "../../types/app";

type StatCardProps = {
  item: StatCardType;
};

export function StatCard({ item }: StatCardProps) {
  return (
    <article className="rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold text-slate-500">{item.label}</p>
      <p className="mt-4 font-display text-4xl font-semibold text-slate-950">{item.value}</p>
      <div className="mt-4 inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
        {item.change}
      </div>
    </article>
  );
}
