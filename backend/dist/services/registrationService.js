"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listPeopleRegistrations = listPeopleRegistrations;
exports.registerPerson = registerPerson;
exports.editPerson = editPerson;
exports.removePerson = removePerson;
exports.listManagerRegistrations = listManagerRegistrations;
exports.registerManager = registerManager;
exports.editManager = editManager;
exports.removeManager = removeManager;
const registrationRepository_1 = require("../repositories/registrationRepository");
async function listPeopleRegistrations() {
    return (0, registrationRepository_1.getPeopleRegistrations)();
}
async function registerPerson(input) {
    return (0, registrationRepository_1.createPersonRegistration)(input);
}
async function editPerson(id, input) {
    return (0, registrationRepository_1.updatePersonRegistration)(id, input);
}
async function removePerson(id) {
    return (0, registrationRepository_1.deletePersonRegistration)(id);
}
async function listManagerRegistrations() {
    return (0, registrationRepository_1.getManagerRegistrations)();
}
async function registerManager(input) {
    return (0, registrationRepository_1.createManagerRegistration)(input);
}
async function editManager(id, input) {
    return (0, registrationRepository_1.updateManagerRegistration)(id, input);
}
async function removeManager(id) {
    return (0, registrationRepository_1.deleteManagerRegistration)(id);
}
