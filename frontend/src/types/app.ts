export type UserRole = "admin" | "manager" | "operator";

export type NavigationKey = "dashboard" | "people" | "managers" | "jobs" | "locations" | "salary";

export type NavigationItem = {
  key: NavigationKey;
  label: string;
  description: string;
  path: string;
};

export type UserSession = {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  language: string;
  token: string;
};

export type AuditLog = {
  id: string;
  actorId: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  entityType: string;
  entityId: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
};

export type DashboardSummary = {
  peopleRegistration: number;
  managerRegistration: number;
  activePeople: number;
  activeManager: number;
  totalWorks: number;
};

export type StatCard = {
  label: string;
  value: string;
  change: string;
};

export type JobItem = {
  id: number;
  title: string;
  location: string;
  salary: string;
  type: string;
  managerName: string;
  isActive: boolean;
  createdAt: string;
};

export type JobFormInput = {
  title: string;
  location: string;
  salary: string;
  type: string;
  managerName: string;
};

export type LocationItem = {
  id: number;
  area: string;
  city: string;
  activeJobs: number;
  demand: string;
  notes: string;
};

export type SalaryBand = {
  id: number;
  roleName: string;
  dailyBand: string;
  weeklyBand: string;
  monthlyBand: string;
};

export type PersonRegistration = {
  id: number;
  fullName: string;
  mobileNumber: string;
  nativeLanguage: string;
  preferredJob: string;
  preferredLocation: string;
  experienceYears: number;
  status: string;
  createdAt: string;
};

export type PersonRegistrationInput = {
  fullName: string;
  mobileNumber: string;
  nativeLanguage: string;
  preferredJob: string;
  preferredLocation: string;
  experienceYears: number;
  status: string;
};

export type ManagerRegistration = {
  id: number;
  companyName: string;
  contactPerson: string;
  mobileNumber: string;
  hiringLocation: string;
  openRoles: number;
  status: string;
  createdAt: string;
};

export type ManagerRegistrationInput = {
  companyName: string;
  contactPerson: string;
  mobileNumber: string;
  hiringLocation: string;
  openRoles: number;
  status: string;
};

export type LoginPayload = {
  username?: string;
  mobileNumber?: string;
  password: string;
  language: string;
  loginType: "manual" | "google";
  role: UserRole;
};
