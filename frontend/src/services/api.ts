import type {
  AuditLog,
  DashboardSummary,
  JobFormInput,
  JobItem,
  LocationItem,
  LoginPayload,
  ManagerRegistration,
  ManagerRegistrationInput,
  PersonRegistration,
  PersonRegistrationInput,
  SalaryBand,
  UserSession
} from "../types/app";
import { apiRequest } from "../lib/apiClient";

export const api = {
  login: (payload: LoginPayload) => apiRequest<{ message: string; user: UserSession }>("/auth/login", { method: "POST", body: payload }),
  getAuditLogs: () => apiRequest<AuditLog[]>("/auth/audit-logs"),
  getDashboardSummary: () => apiRequest<DashboardSummary>("/dashboard/summary"),
  getJobs: (query = "") => apiRequest<JobItem[]>(`/jobs${query}`),
  createJob: (payload: JobFormInput) => apiRequest<JobItem>("/jobs", { method: "POST", body: payload }),
  updateJob: (id: number, payload: JobFormInput) => apiRequest<JobItem>(`/jobs/${id}`, { method: "PUT", body: payload }),
  deleteJob: (id: number) => apiRequest<void>(`/jobs/${id}`, { method: "DELETE" }),
  getLocations: (query = "") => apiRequest<LocationItem[]>(`/locations${query}`),
  getSalaryBands: (query = "") => apiRequest<SalaryBand[]>(`/salary${query}`),
  getPeople: () => apiRequest<PersonRegistration[]>("/registrations/people"),
  createPerson: (payload: PersonRegistrationInput) => apiRequest<PersonRegistration>("/registrations/people", { method: "POST", body: payload }),
  updatePerson: (id: number, payload: PersonRegistrationInput) => apiRequest<PersonRegistration>(`/registrations/people/${id}`, { method: "PUT", body: payload }),
  deletePerson: (id: number) => apiRequest<void>(`/registrations/people/${id}`, { method: "DELETE" }),
  getManagers: () => apiRequest<ManagerRegistration[]>("/registrations/managers"),
  createManager: (payload: ManagerRegistrationInput) => apiRequest<ManagerRegistration>("/registrations/managers", { method: "POST", body: payload }),
  updateManager: (id: number, payload: ManagerRegistrationInput) => apiRequest<ManagerRegistration>(`/registrations/managers/${id}`, { method: "PUT", body: payload }),
  deleteManager: (id: number) => apiRequest<void>(`/registrations/managers/${id}`, { method: "DELETE" })
};
