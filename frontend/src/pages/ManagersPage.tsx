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
import type { ManagerRegistrationInput } from "../types/app";

const emptyForm: ManagerRegistrationInput = { companyName: "", contactPerson: "", mobileNumber: "", hiringLocation: "", openRoles: 0, status: "Active" };

export function ManagersPage() {
  const query = useAsyncData(() => api.getManagers(), []);
  const { pushToast } = useToast();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [form, setForm] = useState<ManagerRegistrationInput>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<number | null>(null);
  const canManage = hasAnyRole("admin", "operator");
  const canDelete = hasAnyRole("admin");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setSubmitError(null);
      if (editingId) {
        const updated = await api.updateManager(editingId, form);
        query.setData((previous) => previous?.map((item) => (item.id === editingId ? updated : item)) || [updated]);
        pushToast("Manager registration updated", "success");
      } else {
        const created = await api.createManager(form);
        query.setData((previous) => (previous ? [created, ...previous] : [created]));
        pushToast("Manager registration created", "success");
      }
      setForm(emptyForm);
      setEditingId(null);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to save manager registration.";
      setSubmitError(message);
      pushToast(message, "error");
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Managers" title="Manager registration and hiring control" description="Register managers and track their live hiring capacity." />
      {canManage ? <FieldForm title={editingId ? "Edit manager" : "Register a manager"} description="Capture hiring owner details and active role capacity." onSubmit={handleSubmit} submitLabel={editingId ? "Update Manager Registration" : "Save Manager Registration"}><FormField label="Company Name"><input value={form.companyName} onChange={(event) => setForm({ ...form, companyName: event.target.value })} className={inputClassName()} /></FormField><FormField label="Contact Person"><input value={form.contactPerson} onChange={(event) => setForm({ ...form, contactPerson: event.target.value })} className={inputClassName()} /></FormField><FormField label="Mobile Number"><input value={form.mobileNumber} onChange={(event) => setForm({ ...form, mobileNumber: event.target.value })} className={inputClassName()} /></FormField><FormField label="Hiring Location"><input value={form.hiringLocation} onChange={(event) => setForm({ ...form, hiringLocation: event.target.value })} className={inputClassName()} /></FormField><FormField label="Open Roles"><input value={form.openRoles} onChange={(event) => setForm({ ...form, openRoles: Number(event.target.value) })} type="number" className={inputClassName()} /></FormField><FormField label="Status"><select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className={inputClassName()}><option>Active</option><option>Inactive</option></select></FormField></FieldForm> : null}
      {submitError ? <ErrorState message={submitError} /> : null}
      {query.loading ? <LoadingState label="Loading manager registrations..." /> : null}
      {query.error ? <ErrorState message={query.error} /> : null}
      {query.data ? <DataTable columns={[
        { key: "companyName", title: "Company", render: (item) => <span className="font-semibold text-slate-950">{item.companyName}</span> },
        { key: "contactPerson", title: "Contact", render: (item) => item.contactPerson },
        { key: "mobileNumber", title: "Mobile", render: (item) => item.mobileNumber },
        { key: "hiringLocation", title: "Location", render: (item) => item.hiringLocation },
        { key: "openRoles", title: "Open Roles", render: (item) => item.openRoles },
        { key: "actions", title: "Actions", render: (item) => canManage ? <div className="flex gap-2"><button className="rounded-xl bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-700" onClick={() => { setEditingId(item.id); setForm({ companyName: item.companyName, contactPerson: item.contactPerson, mobileNumber: item.mobileNumber, hiringLocation: item.hiringLocation, openRoles: item.openRoles, status: item.status }); }}>Edit</button>{canDelete ? <button className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700" onClick={() => setDeleteTarget(item.id)}>Delete</button> : null}</div> : <span className="text-xs text-slate-400">View only</span> }
      ]} rows={query.data} /> : null}
      <ConfirmDialog open={deleteTarget !== null} title="Delete manager registration?" description="This action removes the manager record permanently." onCancel={() => setDeleteTarget(null)} onConfirm={async () => { if (deleteTarget !== null) { try { await api.deleteManager(deleteTarget); query.setData((previous) => previous?.filter((row) => row.id !== deleteTarget) || []); pushToast("Manager registration deleted", "success"); } catch (error) { pushToast(error instanceof Error ? error.message : "Delete failed", "error"); } finally { setDeleteTarget(null); } } }} />
    </div>
  );
}
