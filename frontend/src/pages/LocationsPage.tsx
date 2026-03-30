import { useMemo, useState } from "react";
import { ErrorState } from "../components/feedback/ErrorState";
import { LoadingState } from "../components/feedback/LoadingState";
import { inputClassName } from "../components/forms/FieldForm";
import { DataTable } from "../components/ui/DataTable";
import { PageHeader } from "../components/ui/PageHeader";
import { useAsyncData } from "../hooks/useAsyncData";
import { api } from "../services/api";

export function LocationsPage() {
  const [city, setCity] = useState("");
  const queryString = useMemo(() => (city ? `?city=${encodeURIComponent(city)}` : ""), [city]);
  const query = useAsyncData(() => api.getLocations(queryString), [queryString]);

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Locations" title="Separate page for work areas and local opportunity clusters" description="Review high-demand zones, active jobs, and city-level placement signals." />
      <input value={city} onChange={(event) => setCity(event.target.value)} placeholder="Filter by city" className={inputClassName()} />
      {query.loading ? <LoadingState label="Loading location insights..." /> : null}
      {query.error ? <ErrorState message={query.error} /> : null}
      {query.data ? <DataTable columns={[
        { key: "area", title: "Area", render: (item) => <span className="font-semibold text-slate-950">{item.area}</span> },
        { key: "city", title: "City", render: (item) => item.city },
        { key: "activeJobs", title: "Active Jobs", render: (item) => item.activeJobs },
        { key: "demand", title: "Demand", render: (item) => item.demand },
        { key: "notes", title: "Notes", render: (item) => item.notes }
      ]} rows={query.data} /> : null}
    </div>
  );
}
