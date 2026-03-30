type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-700">{eyebrow}</p>
      <h2 className="font-display text-3xl font-semibold text-slate-950">{title}</h2>
      <p className="max-w-3xl text-sm leading-7 text-slate-600">{description}</p>
    </div>
  );
}
