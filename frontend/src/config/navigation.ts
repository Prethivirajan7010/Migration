import type { NavigationItem } from "../types/app";

export const navigationItems: NavigationItem[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    description: "Overview of registrations, active users, and total work opportunities.",
    path: "/dashboard"
  },
  {
    key: "people",
    label: "People",
    description: "Register workers and track active people ready for local jobs.",
    path: "/people"
  },
  {
    key: "managers",
    label: "Managers",
    description: "Register hiring managers and manage open role capacity.",
    path: "/managers"
  },
  {
    key: "jobs",
    label: "Jobs",
    description: "Manage small job listings and show current local openings clearly.",
    path: "/jobs"
  },
  {
    key: "locations",
    label: "Locations",
    description: "Highlight high-demand neighborhoods, worksites, and travel zones.",
    path: "/locations"
  },
  {
    key: "salary",
    label: "Salary",
    description: "Track daily, weekly, and monthly salary bands across roles.",
    path: "/salary"
  }
];
