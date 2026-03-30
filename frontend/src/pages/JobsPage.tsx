import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import { ConfirmDialog } from "../components/overlay/ConfirmDialog";
import { ErrorState } from "../components/feedback/ErrorState";
import { LoadingState } from "../components/feedback/LoadingState";
import { FieldForm, FormField, inputClassName } from "../components/forms/FieldForm";
import { DataTable } from "../components/ui/DataTable";
import { PageHeader } from "../components/ui/PageHeader";
import { useAsyncData } from "../hooks/useAsyncData";
import { hasAnyRole } from "../lib/roles";
import { useToast } from "../providers/ToastProvider";
import { api } from "../services/api";
import type { JobFormInput } from "../types/app";

const emptyForm: JobFormInput = { title: "", location: "", salary: "", type: "", managerName: "" };

export function JobsPage() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [form, setForm] = useState<JobFormInput>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<number | null>(null);
  const { pushToast } = useToast();
  const canManage = hasAnyRole("admin", "manager");
  const canDelete = hasAnyRole("admin");

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (location) params.set("location", location);
    if (type) params.set("type", type);
    const text = params.toString();
    return text ? `?${text}` : "";
  }, [search, location, type]);

  const query = useAsyncData(() => api.getJobs(queryString), [queryString]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setSubmitError(null);
      if (editingId) {
        const updated = await api.updateJob(editingId, form);
        query.setData((previous) => previous?.map((item) => (item.id === editingId ? updated : item)) || [updated]);
        pushToast("Job updated", "success");
      } else {
        const created = await api.createJob(form);
        query.setData((previous) => (previous ? [created, ...previous] : [created]));
        pushToast("Job created", "success");
      }
      setForm(emptyForm);
      setEditingId(null);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to save job.";
      setSubmitError(message);
      pushToast(message, "error");
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Jobs" title="Dedicated small jobs listing page" description="Create, edit, search, and manage live openings by role permissions." />
      {canManage ? <FieldForm title={editingId ? "Edit job listing" : "Create job listing"} description="Add or update a local job opening for migrant workers." onSubmit={handleSubmit} submitLabel={editingId ? "Update Job" : "Create Job"}><FormField label="Job Title"><input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} className={inputClassName()} /></FormField><FormField label="Location"><input value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} className={inputClassName()} /></FormField><FormField label="Salary"><input value={form.salary} onChange={(event) => setForm({ ...form, salary: event.target.value })} className={inputClassName()} /></FormField><FormField label="Type"><input value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })} className={inputClassName()} /></FormField><FormField label="Manager Name"><input value={form.managerName} onChange={(event) => setForm({ ...form, managerName: event.target.value })} className={inputClassName()} /></FormField></FieldForm> : null}
      {submitError ? <ErrorState message={submitError} /> : null}
      <section className="grid gap-4 md:grid-cols-3"><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search job title" className={inputClassName()} /><input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Filter by location" className={inputClassName()} /><input value={type} onChange={(event) => setType(event.target.value)} placeholder="Filter by type" className={inputClassName()} /></section>
      {query.loading ? <LoadingState label="Loading jobs..." /> : null}
      {query.error ? <ErrorState message={query.error} /> : null}
      {query.data ? <DataTable columns={[
        { key: "title", title: "Job Title", render: (item) => <span className="font-semibold text-slate-950">{item.title}</span> },
        { key: "location", title: "Location", render: (item) => item.location },
        { key: "salary", title: "Salary", render: (item) => item.salary },
        { key: "type", title: "Hiring Type", render: (item) => item.type },
        { key: "managerName", title: "Manager", render: (item) => item.managerName },
        { key: "actions", title: "Actions", render: (item) => canManage ? <div className="flex gap-2"><button className="rounded-xl bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-700" onClick={() => { setEditingId(item.id); setForm({ title: item.title, location: item.location, salary: item.salary, type: item.type, managerName: item.managerName }); }}>Edit</button>{canDelete ? <button className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700" onClick={() => setDeleteTarget(item.id)}>Delete</button> : null}</div> : <span className="text-xs text-slate-400">View only</span> }
      ]} rows={query.data} /> : null}
      <ConfirmDialog open={deleteTarget !== null} title="Delete job?" description="This action removes the selected job permanently." onCancel={() => setDeleteTarget(null)} onConfirm={async () => { if (deleteTarget !== null) { try { await api.deleteJob(deleteTarget); query.setData((previous) => previous?.filter((row) => row.id !== deleteTarget) || []); pushToast("Job deleted", "success"); } catch (error) { pushToast(error instanceof Error ? error.message : "Delete failed", "error"); } finally { setDeleteTarget(null); } } }} />
    </div>
  );
}
