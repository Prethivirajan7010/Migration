"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardSummary = getDashboardSummary;
const jobRepository_1 = require("./jobRepository");
const registrationRepository_1 = require("./registrationRepository");
async function getDashboardSummary() {
    const [people, managers, jobs] = await Promise.all([
        (0, registrationRepository_1.getPeopleRegistrations)(),
        (0, registrationRepository_1.getManagerRegistrations)(),
        (0, jobRepository_1.getJobs)({})
    ]);
    return {
        peopleRegistration: people.length,
        managerRegistration: managers.length,
        activePeople: people.filter((item) => item.status.toLowerCase() === "active").length,
        activeManager: managers.filter((item) => item.status.toLowerCase() === "active").length,
        totalWorks: jobs.filter((item) => item.isActive).length
    };
}
