import { useMemo, useState } from "react";
import { ErrorState } from "../components/feedback/ErrorState";
import { LoadingState } from "../components/feedback/LoadingState";
import { inputClassName } from "../components/forms/FieldForm";
import { DataTable } from "../components/ui/DataTable";
import { PageHeader } from "../components/ui/PageHeader";
import { useAsyncData } from "../hooks/useAsyncData";
import { api } from "../services/api";

export function SalaryPage() {
  const [role, setRole] = useState("");
  const queryString = useMemo(() => (role ? `?role=${encodeURIComponent(role)}` : ""), [role]);
  const query = useAsyncData(() => api.getSalaryBands(queryString), [queryString]);

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Salary" title="Separate salary intelligence page for local job matching" description="Give workers and managers a clean view of daily, weekly, and monthly pay ranges before placement." />
      <input value={role} onChange={(event) => setRole(event.target.value)} placeholder="Filter by role" className={inputClassName()} />
      {query.loading ? <LoadingState label="Loading salary bands..." /> : null}
      {query.error ? <ErrorState message={query.error} /> : null}
      {query.data ? <DataTable columns={[
        { key: "roleName", title: "Role", render: (item) => <span className="font-semibold text-slate-950">{item.roleName}</span> },
        { key: "dailyBand", title: "Daily", render: (item) => item.dailyBand },
        { key: "weeklyBand", title: "Weekly", render: (item) => item.weeklyBand },
        { key: "monthlyBand", title: "Monthly", render: (item) => item.monthlyBand }
      ]} rows={query.data} /> : null}
    </div>
  );
}
