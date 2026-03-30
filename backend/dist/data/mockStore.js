"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mockAuditLogs = exports.mockUsers = exports.salaries = exports.locations = exports.jobs = exports.managerRegistrations = exports.peopleRegistrations = void 0;
exports.appendPersonRegistration = appendPersonRegistration;
exports.appendManagerRegistration = appendManagerRegistration;
const env_1 = require("../config/env");
const password_1 = require("../utils/password");
const now = new Date().toISOString();
exports.peopleRegistrations = [
    {
        id: 1,
        fullName: "Arun Kumar",
        mobileNumber: "9876543210",
        nativeLanguage: "Tamil",
        preferredJob: "Construction Helper",
        preferredLocation: "Guindy, Chennai",
        experienceYears: 2,
        status: "Active",
        createdAt: now
    },
    {
        id: 2,
        fullName: "Ramesh Yadav",
        mobileNumber: "9123456780",
        nativeLanguage: "Hindi",
        preferredJob: "Delivery Loader",
        preferredLocation: "Tambaram, Chennai",
        experienceYears: 3,
        status: "Active",
        createdAt: now
    }
];
exports.managerRegistrations = [
    {
        id: 1,
        companyName: "Sri Build Team",
        contactPerson: "Senthil Kumar",
        mobileNumber: "9003004005",
        hiringLocation: "Chennai",
        openRoles: 8,
        status: "Active",
        createdAt: now
    },
    {
        id: 2,
        companyName: "Metro Packers",
        contactPerson: "Asha Rao",
        mobileNumber: "9845001122",
        hiringLocation: "Bengaluru",
        openRoles: 5,
        status: "Active",
        createdAt: now
    }
];
exports.jobs = [
    {
        id: 1,
        title: "Construction Helper",
        location: "Guindy, Chennai",
        salary: "Rs 750 / day",
        type: "Immediate",
        managerName: "Sri Build Team",
        isActive: true,
        createdAt: now
    },
    {
        id: 2,
        title: "Packing Assistant",
        location: "Peenya, Bengaluru",
        salary: "Rs 16,000 / month",
        type: "Shift",
        managerName: "Metro Packers",
        isActive: true,
        createdAt: now
    },
    {
        id: 3,
        title: "Tea Stall Support",
        location: "Kukatpally, Hyderabad",
        salary: "Rs 600 / day",
        type: "Part-time",
        managerName: "City Foods",
        isActive: true,
        createdAt: now
    }
];
exports.locations = [
    {
        id: 1,
        area: "Guindy Industrial Belt",
        city: "Chennai",
        activeJobs: 48,
        demand: "High",
        notes: "Strong demand for helpers, cleaners, and site support roles."
    },
    {
        id: 2,
        area: "Peenya Phase 2",
        city: "Bengaluru",
        activeJobs: 36,
        demand: "High",
        notes: "Warehouse, packing, and loading jobs available across shifts."
    },
    {
        id: 3,
        area: "Kukatpally Market Zone",
        city: "Hyderabad",
        activeJobs: 21,
        demand: "Medium",
        notes: "Retail and food service jobs with flexible timings."
    }
];
exports.salaries = [
    {
        id: 1,
        roleName: "Construction Helper",
        dailyBand: "Rs 650 - Rs 850",
        weeklyBand: "Rs 4,200 - Rs 5,500",
        monthlyBand: "Rs 17,000 - Rs 22,000"
    },
    {
        id: 2,
        roleName: "Packing Assistant",
        dailyBand: "Rs 550 - Rs 700",
        weeklyBand: "Rs 3,900 - Rs 4,900",
        monthlyBand: "Rs 14,000 - Rs 17,000"
    },
    {
        id: 3,
        roleName: "Delivery Loader",
        dailyBand: "Rs 700 - Rs 900",
        weeklyBand: "Rs 4,800 - Rs 6,000",
        monthlyBand: "Rs 18,000 - Rs 22,500"
    }
];
exports.mockUsers = [
    {
        id: "user-admin-1",
        name: "System Admin",
        username: env_1.env.defaultAdminUsername,
        mobileNumber: "9999999999",
        passwordHash: (0, password_1.hashPassword)(env_1.env.defaultAdminPassword),
        role: "admin",
        status: "Active",
        createdAt: now
    },
    {
        id: "user-manager-1",
        name: "Field Manager",
        username: "manager",
        mobileNumber: "8888888888",
        passwordHash: (0, password_1.hashPassword)("Manager@123"),
        role: "manager",
        status: "Active",
        createdAt: now
    },
    {
        id: "user-operator-1",
        name: "Field Operator",
        username: "operator",
        mobileNumber: "7777777777",
        passwordHash: (0, password_1.hashPassword)("Operator@123"),
        role: "operator",
        status: "Active",
        createdAt: now
    }
];
exports.mockAuditLogs = [];
function appendPersonRegistration(input) {
    const record = { id: exports.peopleRegistrations.length + 1, createdAt: new Date().toISOString(), ...input };
    exports.peopleRegistrations.unshift(record);
    return record;
}
function appendManagerRegistration(input) {
    const record = { id: exports.managerRegistrations.length + 1, createdAt: new Date().toISOString(), ...input };
    exports.managerRegistrations.unshift(record);
    return record;
}
