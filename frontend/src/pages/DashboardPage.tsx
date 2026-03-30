import { useMemo } from "react";
import { ErrorState } from "../components/feedback/ErrorState";
import { LoadingState } from "../components/feedback/LoadingState";
import { DataTable } from "../components/ui/DataTable";
import { PageHeader } from "../components/ui/PageHeader";
import { StatCard } from "../components/ui/StatCard";
import { useAsyncData } from "../hooks/useAsyncData";
import { getCurrentRole } from "../lib/roles";
import { api } from "../services/api";

export function DashboardPage() {
  const summaryQuery = useAsyncData(() => api.getDashboardSummary(), []);
  const jobsQuery = useAsyncData(() => api.getJobs(), []);
  const role = getCurrentRole();
  const auditQuery = useAsyncData(() => (role === "admin" ? api.getAuditLogs() : Promise.resolve([])), [role]);

  const statCards = useMemo(() => {
    const summary = summaryQuery.data;
    if (!summary) return [];
    return [
      { label: "People Registration", value: String(summary.peopleRegistration), change: "Live total" },
      { label: "Manager Registration", value: String(summary.managerRegistration), change: "Live total" },
      { label: "Active People", value: String(summary.activePeople), change: "Ready to work" },
      { label: "Active Manager", value: String(summary.activeManager), change: "Hiring now" },
      { label: "Total No Works", value: String(summary.totalWorks), change: "Active opportunities" }
    ];
  }, [summaryQuery.data]);

  if (summaryQuery.loading || jobsQuery.loading || (role === "admin" && auditQuery.loading)) {
    return <LoadingState label="Loading dashboard insights..." />;
  }

  if (summaryQuery.error || jobsQuery.error || (role === "admin" && auditQuery.error) || !summaryQuery.data || !jobsQuery.data) {
    return <ErrorState message={summaryQuery.error || jobsQuery.error || auditQuery.error || "Unable to load dashboard data."} />;
  }

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Dashboard" title="Premium operations overview for migrant worker placement" description="Track registrations, active managers, work volume, and recent admin actions with live API-backed data." />
      <section className="grid gap-4 xl:grid-cols-5">{statCards.map((item) => <StatCard key={item.label} item={item} />)}</section>
      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[32px] border border-slate-200/80 bg-[linear-gradient(160deg,#fffefb_0%,#f8f1e5_100%)] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-700">Executive summary</p>
          <h3 className="mt-3 font-display text-3xl font-semibold text-slate-950">Login, registrations, and hiring operations are now connected to backend APIs.</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-[24px] border border-white/70 bg-white/80 p-5 shadow-sm"><p className="text-base font-semibold text-slate-900">People pipeline</p><p className="mt-2 text-sm leading-6 text-slate-600">{summaryQuery.data.peopleRegistration} worker registrations are available for matching.</p></div>
            <div className="rounded-[24px] border border-white/70 bg-white/80 p-5 shadow-sm"><p className="text-base font-semibold text-slate-900">Manager demand</p><p className="mt-2 text-sm leading-6 text-slate-600">{summaryQuery.data.activeManager} active managers can create and manage roles.</p></div>
            <div className="rounded-[24px] border border-white/70 bg-white/80 p-5 shadow-sm"><p className="text-base font-semibold text-slate-900">Placement readiness</p><p className="mt-2 text-sm leading-6 text-slate-600">{summaryQuery.data.totalWorks} total jobs are currently available in the system.</p></div>
          </div>
        </div>
        <div className="rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-700">Today</p>
          <div className="mt-5 space-y-4">
            <div className="rounded-[22px] bg-sand-50 p-4"><p className="text-sm font-semibold text-slate-900">{summaryQuery.data.activePeople} active workers</p><p className="mt-1 text-sm text-slate-600">Workers available for immediate matching.</p></div>
            <div className="rounded-[22px] bg-sand-50 p-4"><p className="text-sm font-semibold text-slate-900">{summaryQuery.data.managerRegistration} manager records</p><p className="mt-1 text-sm text-slate-600">Hiring managers visible to operations teams.</p></div>
            <div className="rounded-[22px] bg-sand-50 p-4"><p className="text-sm font-semibold text-slate-900">{jobsQuery.data.length} jobs listed</p><p className="mt-1 text-sm text-slate-600">Live job feed from the job API.</p></div>
          </div>
        </div>
      </section>
      <section className="space-y-4">
        <PageHeader eyebrow="Recent jobs" title="Latest local opportunities" description="Live data preview from the jobs page." />
        <DataTable columns={[
          { key: "title", title: "Job", render: (item) => <span className="font-semibold text-slate-950">{item.title}</span> },
          { key: "location", title: "Location", render: (item) => item.location },
          { key: "salary", title: "Salary", render: (item) => item.salary },
          { key: "managerName", title: "Manager", render: (item) => item.managerName }
        ]} rows={jobsQuery.data.slice(0, 5)} />
      </section>
      {role === "admin" ? (
        <section className="space-y-4">
          <PageHeader eyebrow="Audit logs" title="Recent admin actions" description="Latest write actions recorded by the backend audit trail." />
          <DataTable columns={[
            { key: "actorName", title: "Actor", render: (item) => <span className="font-semibold text-slate-950">{item.actorName}</span> },
            { key: "actorRole", title: "Role", render: (item) => item.actorRole },
            { key: "action", title: "Action", render: (item) => item.action },
            { key: "entityType", title: "Entity", render: (item) => item.entityType },
            { key: "createdAt", title: "Time", render: (item) => new Date(item.createdAt).toLocaleString() }
          ]} rows={auditQuery.data || []} />
        </section>
      ) : null}
    </div>
  );
}
