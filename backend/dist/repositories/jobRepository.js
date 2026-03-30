"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getJobs = getJobs;
exports.createJob = createJob;
exports.updateJob = updateJob;
exports.deleteJob = deleteJob;
const mockStore_1 = require("../data/mockStore");
const JobModel_1 = require("../models/JobModel");
const queryRunner_1 = require("./queryRunner");
function mapJob(document) {
    return {
        id: parseInt(String(document._id).slice(-6), 16) || Date.now(),
        title: document.title,
        location: document.location,
        salary: document.salary,
        type: document.type,
        managerName: document.managerName,
        isActive: Boolean(document.isActive),
        createdAt: document.createdAt ? new Date(document.createdAt).toISOString() : new Date().toISOString()
    };
}
async function getJobs(filters) {
    return (0, queryRunner_1.executeQuery)(async () => {
        const query = {};
        if (filters.search)
            query.title = { $regex: filters.search, $options: "i" };
        if (filters.location)
            query.location = { $regex: filters.location, $options: "i" };
        if (filters.type)
            query.type = { $regex: filters.type, $options: "i" };
        const result = await JobModel_1.JobModel.find(query).sort({ createdAt: -1 }).lean();
        return result.map(mapJob);
    }, () => mockStore_1.jobs.filter((job) => {
        const matchesSearch = !filters.search || job.title.toLowerCase().includes(filters.search.toLowerCase());
        const matchesLocation = !filters.location || job.location.toLowerCase().includes(filters.location.toLowerCase());
        const matchesType = !filters.type || job.type.toLowerCase().includes(filters.type.toLowerCase());
        return matchesSearch && matchesLocation && matchesType;
    }));
}
async function createJob(input) {
    return (0, queryRunner_1.executeQuery)(async () => {
        const created = await JobModel_1.JobModel.create({ ...input, isActive: true });
        return mapJob(created.toObject());
    }, () => {
        const record = { id: mockStore_1.jobs.length + 1, createdAt: new Date().toISOString(), isActive: true, ...input };
        mockStore_1.jobs.unshift(record);
        return record;
    });
}
async function updateJob(id, input) {
    return (0, queryRunner_1.executeQuery)(async () => {
        const docs = await JobModel_1.JobModel.find({}).sort({ createdAt: -1 });
        const doc = docs.find((item) => parseInt(String(item._id).slice(-6), 16) === id);
        if (!doc)
            return null;
        doc.set(input);
        await doc.save();
        return mapJob(doc.toObject());
    }, () => {
        const index = mockStore_1.jobs.findIndex((item) => item.id === id);
        if (index === -1)
            return null;
        mockStore_1.jobs[index] = { ...mockStore_1.jobs[index], ...input };
        return mockStore_1.jobs[index];
    });
}
async function deleteJob(id) {
    return (0, queryRunner_1.executeQuery)(async () => {
        const docs = await JobModel_1.JobModel.find({}).sort({ createdAt: -1 });
        const doc = docs.find((item) => parseInt(String(item._id).slice(-6), 16) === id);
        if (!doc)
            return false;
        await JobModel_1.JobModel.deleteOne({ _id: doc._id });
        return true;
    }, () => {
        const index = mockStore_1.jobs.findIndex((item) => item.id === id);
        if (index === -1)
            return false;
        mockStore_1.jobs.splice(index, 1);
        return true;
    });
}
