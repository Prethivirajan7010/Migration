import type { JobRow, NavItem, StatCard } from "./types";

export const languages = [
  "English",
  "Tamil",
  "Hindi",
  "Telugu",
  "Kannada",
  "Malayalam"
];

export const stats: StatCard[] = [
  { label: "People Registration", value: "1,248", change: "+14% this week" },
  { label: "Manager Registration", value: "186", change: "+8 new today" },
  { label: "Active People", value: "913", change: "76% engaged" },
  { label: "Active Manager", value: "121", change: "11 hiring now" },
  { label: "Total No Works", value: "2,463", change: "132 fresh listings" }
];

export const sidebarItems: NavItem[] = [
  { label: "Job", description: "Daily openings for helpers, loaders, cleaners, and drivers" },
  { label: "Location", description: "Nearby markets, workshops, sites, and apartment jobs" },
  { label: "Salary", description: "Daily wage, weekly pay, and monthly salary insights" }
];

export const jobs: JobRow[] = [
  { title: "Construction Helper", location: "Guindy, Chennai", salary: "₹750 / day", type: "Immediate" },
  { title: "Packing Assistant", location: "Peenya, Bengaluru", salary: "₹16,000 / month", type: "Shift" },
  { title: "Tea Stall Support", location: "Kukatpally, Hyderabad", salary: "₹600 / day", type: "Part-time" },
  { title: "Delivery Loader", location: "Tambaram, Chennai", salary: "₹18,500 / month", type: "Full-time" }
];
