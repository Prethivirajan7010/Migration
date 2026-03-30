"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPeopleRegistrations = getPeopleRegistrations;
exports.createPersonRegistration = createPersonRegistration;
exports.updatePersonRegistration = updatePersonRegistration;
exports.deletePersonRegistration = deletePersonRegistration;
exports.getManagerRegistrations = getManagerRegistrations;
exports.createManagerRegistration = createManagerRegistration;
exports.updateManagerRegistration = updateManagerRegistration;
exports.deleteManagerRegistration = deleteManagerRegistration;
const mockStore_1 = require("../data/mockStore");
const ManagerRegistrationModel_1 = require("../models/ManagerRegistrationModel");
const PersonRegistrationModel_1 = require("../models/PersonRegistrationModel");
const queryRunner_1 = require("./queryRunner");
function mapPerson(document) {
    return {
        id: parseInt(String(document._id).slice(-6), 16) || Date.now(),
        fullName: document.fullName,
        mobileNumber: document.mobileNumber,
        nativeLanguage: document.nativeLanguage,
        preferredJob: document.preferredJob,
        preferredLocation: document.preferredLocation,
        experienceYears: Number(document.experienceYears),
        status: document.status,
        createdAt: document.createdAt ? new Date(document.createdAt).toISOString() : new Date().toISOString()
    };
}
function mapManager(document) {
    return {
        id: parseInt(String(document._id).slice(-6), 16) || Date.now(),
        companyName: document.companyName,
        contactPerson: document.contactPerson,
        mobileNumber: document.mobileNumber,
        hiringLocation: document.hiringLocation,
        openRoles: Number(document.openRoles),
        status: document.status,
        createdAt: document.createdAt ? new Date(document.createdAt).toISOString() : new Date().toISOString()
    };
}
async function getPeopleRegistrations() {
    return (0, queryRunner_1.executeQuery)(async () => {
        const result = await PersonRegistrationModel_1.PersonRegistrationModel.find({}).sort({ createdAt: -1 }).lean();
        return result.map(mapPerson);
    }, () => mockStore_1.peopleRegistrations);
}
async function createPersonRegistration(input) {
    return (0, queryRunner_1.executeQuery)(async () => {
        const created = await PersonRegistrationModel_1.PersonRegistrationModel.create(input);
        return mapPerson(created.toObject());
    }, () => (0, mockStore_1.appendPersonRegistration)(input));
}
async function updatePersonRegistration(id, input) {
    return (0, queryRunner_1.executeQuery)(async () => {
        const docs = await PersonRegistrationModel_1.PersonRegistrationModel.find({}).sort({ createdAt: -1 });
        const doc = docs.find((item) => parseInt(String(item._id).slice(-6), 16) === id);
        if (!doc)
            return null;
        doc.set(input);
        await doc.save();
        return mapPerson(doc.toObject());
    }, () => {
        const index = mockStore_1.peopleRegistrations.findIndex((item) => item.id === id);
        if (index === -1)
            return null;
        mockStore_1.peopleRegistrations[index] = { ...mockStore_1.peopleRegistrations[index], ...input };
        return mockStore_1.peopleRegistrations[index];
    });
}
async function deletePersonRegistration(id) {
    return (0, queryRunner_1.executeQuery)(async () => {
        const docs = await PersonRegistrationModel_1.PersonRegistrationModel.find({}).sort({ createdAt: -1 });
        const doc = docs.find((item) => parseInt(String(item._id).slice(-6), 16) === id);
        if (!doc)
            return false;
        await PersonRegistrationModel_1.PersonRegistrationModel.deleteOne({ _id: doc._id });
        return true;
    }, () => {
        const index = mockStore_1.peopleRegistrations.findIndex((item) => item.id === id);
        if (index === -1)
            return false;
        mockStore_1.peopleRegistrations.splice(index, 1);
        return true;
    });
}
async function getManagerRegistrations() {
    return (0, queryRunner_1.executeQuery)(async () => {
        const result = await ManagerRegistrationModel_1.ManagerRegistrationModel.find({}).sort({ createdAt: -1 }).lean();
        return result.map(mapManager);
    }, () => mockStore_1.managerRegistrations);
}
async function createManagerRegistration(input) {
    return (0, queryRunner_1.executeQuery)(async () => {
        const created = await ManagerRegistrationModel_1.ManagerRegistrationModel.create(input);
        return mapManager(created.toObject());
    }, () => (0, mockStore_1.appendManagerRegistration)(input));
}
async function updateManagerRegistration(id, input) {
    return (0, queryRunner_1.executeQuery)(async () => {
        const docs = await ManagerRegistrationModel_1.ManagerRegistrationModel.find({}).sort({ createdAt: -1 });
        const doc = docs.find((item) => parseInt(String(item._id).slice(-6), 16) === id);
        if (!doc)
            return null;
        doc.set(input);
        await doc.save();
        return mapManager(doc.toObject());
    }, () => {
        const index = mockStore_1.managerRegistrations.findIndex((item) => item.id === id);
        if (index === -1)
            return null;
        mockStore_1.managerRegistrations[index] = { ...mockStore_1.managerRegistrations[index], ...input };
        return mockStore_1.managerRegistrations[index];
    });
}
async function deleteManagerRegistration(id) {
    return (0, queryRunner_1.executeQuery)(async () => {
        const docs = await ManagerRegistrationModel_1.ManagerRegistrationModel.find({}).sort({ createdAt: -1 });
        const doc = docs.find((item) => parseInt(String(item._id).slice(-6), 16) === id);
        if (!doc)
            return false;
        await ManagerRegistrationModel_1.ManagerRegistrationModel.deleteOne({ _id: doc._id });
        return true;
    }, () => {
        const index = mockStore_1.managerRegistrations.findIndex((item) => item.id === id);
        if (index === -1)
            return false;
        mockStore_1.managerRegistrations.splice(index, 1);
        return true;
    });
}
