import { LoaderCircle } from "lucide-react";

export function LoadingState({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex min-h-[180px] items-center justify-center rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-sm">
      <div className="inline-flex items-center gap-3 text-sm font-semibold text-slate-600">
        <LoaderCircle className="h-4 w-4 animate-spin" />
        {label}
      </div>
    </div>
  );
}
