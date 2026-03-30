import type { FormEvent } from "react";
import { useState } from "react";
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
import type { PersonRegistrationInput } from "../types/app";

const emptyForm: PersonRegistrationInput = { fullName: "", mobileNumber: "", nativeLanguage: "", preferredJob: "", preferredLocation: "", experienceYears: 0, status: "Active" };

export function PeoplePage() {
  const query = useAsyncData(() => api.getPeople(), []);
  const { pushToast } = useToast();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [form, setForm] = useState<PersonRegistrationInput>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<number | null>(null);
  const canManage = hasAnyRole("admin", "operator");
  const canDelete = hasAnyRole("admin");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setSubmitError(null);
      if (editingId) {
        const updated = await api.updatePerson(editingId, form);
        query.setData((previous) => previous?.map((item) => (item.id === editingId ? updated : item)) || [updated]);
        pushToast("Worker registration updated", "success");
      } else {
        const created = await api.createPerson(form);
        query.setData((previous) => (previous ? [created, ...previous] : [created]));
        pushToast("Worker registration created", "success");
      }
      setForm(emptyForm);
      setEditingId(null);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to save worker registration.";
      setSubmitError(message);
      pushToast(message, "error");
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="People" title="Worker registration and readiness" description="Register migrant workers and maintain a live operational list." />
      {canManage ? <FieldForm title={editingId ? "Edit worker" : "Register a worker"} description="Capture the key worker details required for fast placement." onSubmit={handleSubmit} submitLabel={editingId ? "Update Worker Registration" : "Save Worker Registration"}><FormField label="Full Name"><input value={form.fullName} onChange={(event) => setForm({ ...form, fullName: event.target.value })} className={inputClassName()} /></FormField><FormField label="Mobile Number"><input value={form.mobileNumber} onChange={(event) => setForm({ ...form, mobileNumber: event.target.value })} className={inputClassName()} /></FormField><FormField label="Native Language"><input value={form.nativeLanguage} onChange={(event) => setForm({ ...form, nativeLanguage: event.target.value })} className={inputClassName()} /></FormField><FormField label="Preferred Job"><input value={form.preferredJob} onChange={(event) => setForm({ ...form, preferredJob: event.target.value })} className={inputClassName()} /></FormField><FormField label="Preferred Location"><input value={form.preferredLocation} onChange={(event) => setForm({ ...form, preferredLocation: event.target.value })} className={inputClassName()} /></FormField><FormField label="Experience Years"><input value={form.experienceYears} onChange={(event) => setForm({ ...form, experienceYears: Number(event.target.value) })} type="number" className={inputClassName()} /></FormField><FormField label="Status"><select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className={inputClassName()}><option>Active</option><option>Inactive</option></select></FormField></FieldForm> : null}
      {submitError ? <ErrorState message={submitError} /> : null}
      {query.loading ? <LoadingState label="Loading worker registrations..." /> : null}
      {query.error ? <ErrorState message={query.error} /> : null}
      {query.data ? <DataTable columns={[
        { key: "fullName", title: "Name", render: (item) => <span className="font-semibold text-slate-950">{item.fullName}</span> },
        { key: "mobileNumber", title: "Mobile", render: (item) => item.mobileNumber },
        { key: "preferredJob", title: "Preferred Job", render: (item) => item.preferredJob },
        { key: "preferredLocation", title: "Location", render: (item) => item.preferredLocation },
        { key: "status", title: "Status", render: (item) => item.status },
        { key: "actions", title: "Actions", render: (item) => canManage ? <div className="flex gap-2"><button className="rounded-xl bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-700" onClick={() => { setEditingId(item.id); setForm({ fullName: item.fullName, mobileNumber: item.mobileNumber, nativeLanguage: item.nativeLanguage, preferredJob: item.preferredJob, preferredLocation: item.preferredLocation, experienceYears: item.experienceYears, status: item.status }); }}>Edit</button>{canDelete ? <button className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700" onClick={() => setDeleteTarget(item.id)}>Delete</button> : null}</div> : <span className="text-xs text-slate-400">View only</span> }
      ]} rows={query.data} /> : null}
      <ConfirmDialog open={deleteTarget !== null} title="Delete worker registration?" description="This action removes the worker registration permanently." onCancel={() => setDeleteTarget(null)} onConfirm={async () => { if (deleteTarget !== null) { try { await api.deletePerson(deleteTarget); query.setData((previous) => previous?.filter((row) => row.id !== deleteTarget) || []); pushToast("Worker registration deleted", "success"); } catch (error) { pushToast(error instanceof Error ? error.message : "Delete failed", "error"); } finally { setDeleteTarget(null); } } }} />
    </div>
  );
}
