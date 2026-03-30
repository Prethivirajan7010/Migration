import {
  appendManagerRegistration,
  appendPersonRegistration,
  managerRegistrations,
  peopleRegistrations
} from "../data/mockStore";
import { ManagerRegistrationModel } from "../models/ManagerRegistrationModel";
import { PersonRegistrationModel } from "../models/PersonRegistrationModel";
import type {
  ManagerRegistration,
  ManagerRegistrationInput,
  PersonRegistration,
  PersonRegistrationInput
} from "../types/domain";
import { executeQuery } from "./queryRunner";

function mapPerson(document: any): PersonRegistration {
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

function mapManager(document: any): ManagerRegistration {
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

export async function getPeopleRegistrations(): Promise<PersonRegistration[]> {
  return executeQuery(async () => {
    const result = await PersonRegistrationModel.find({}).sort({ createdAt: -1 }).lean();
    return result.map(mapPerson);
  }, () => peopleRegistrations);
}

export async function createPersonRegistration(input: PersonRegistrationInput): Promise<PersonRegistration> {
  return executeQuery(async () => {
    const created = await PersonRegistrationModel.create(input);
    return mapPerson(created.toObject());
  }, () => appendPersonRegistration(input));
}

export async function updatePersonRegistration(id: number, input: PersonRegistrationInput): Promise<PersonRegistration | null> {
  return executeQuery(async () => {
    const docs = await PersonRegistrationModel.find({}).sort({ createdAt: -1 });
    const doc = docs.find((item) => parseInt(String(item._id).slice(-6), 16) === id);
    if (!doc) return null;
    doc.set(input);
    await doc.save();
    return mapPerson(doc.toObject());
  }, () => {
    const index = peopleRegistrations.findIndex((item) => item.id === id);
    if (index === -1) return null;
    peopleRegistrations[index] = { ...peopleRegistrations[index], ...input };
    return peopleRegistrations[index];
  });
}

export async function deletePersonRegistration(id: number): Promise<boolean> {
  return executeQuery(async () => {
    const docs = await PersonRegistrationModel.find({}).sort({ createdAt: -1 });
    const doc = docs.find((item) => parseInt(String(item._id).slice(-6), 16) === id);
    if (!doc) return false;
    await PersonRegistrationModel.deleteOne({ _id: doc._id });
    return true;
  }, () => {
    const index = peopleRegistrations.findIndex((item) => item.id === id);
    if (index === -1) return false;
    peopleRegistrations.splice(index, 1);
    return true;
  });
}

export async function getManagerRegistrations(): Promise<ManagerRegistration[]> {
  return executeQuery(async () => {
    const result = await ManagerRegistrationModel.find({}).sort({ createdAt: -1 }).lean();
    return result.map(mapManager);
  }, () => managerRegistrations);
}

export async function createManagerRegistration(input: ManagerRegistrationInput): Promise<ManagerRegistration> {
  return executeQuery(async () => {
    const created = await ManagerRegistrationModel.create(input);
    return mapManager(created.toObject());
  }, () => appendManagerRegistration(input));
}

export async function updateManagerRegistration(id: number, input: ManagerRegistrationInput): Promise<ManagerRegistration | null> {
  return executeQuery(async () => {
    const docs = await ManagerRegistrationModel.find({}).sort({ createdAt: -1 });
    const doc = docs.find((item) => parseInt(String(item._id).slice(-6), 16) === id);
    if (!doc) return null;
    doc.set(input);
    await doc.save();
    return mapManager(doc.toObject());
  }, () => {
    const index = managerRegistrations.findIndex((item) => item.id === id);
    if (index === -1) return null;
    managerRegistrations[index] = { ...managerRegistrations[index], ...input };
    return managerRegistrations[index];
  });
}

export async function deleteManagerRegistration(id: number): Promise<boolean> {
  return executeQuery(async () => {
    const docs = await ManagerRegistrationModel.find({}).sort({ createdAt: -1 });
    const doc = docs.find((item) => parseInt(String(item._id).slice(-6), 16) === id);
    if (!doc) return false;
    await ManagerRegistrationModel.deleteOne({ _id: doc._id });
    return true;
  }, () => {
    const index = managerRegistrations.findIndex((item) => item.id === id);
    if (index === -1) return false;
    managerRegistrations.splice(index, 1);
    return true;
  });
}
