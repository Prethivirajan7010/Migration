"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listJobs = listJobs;
exports.addJob = addJob;
exports.editJob = editJob;
exports.removeJob = removeJob;
const jobRepository_1 = require("../repositories/jobRepository");
async function listJobs(filters) {
    return (0, jobRepository_1.getJobs)(filters);
}
async function addJob(payload) {
    return (0, jobRepository_1.createJob)(payload);
}
async function editJob(id, payload) {
    return (0, jobRepository_1.updateJob)(id, payload);
}
async function removeJob(id) {
    return (0, jobRepository_1.deleteJob)(id);
}
