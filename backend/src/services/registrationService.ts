import {
  createManagerRegistration,
  createPersonRegistration,
  deleteManagerRegistration,
  deletePersonRegistration,
  getManagerRegistrations,
  getPeopleRegistrations,
  updateManagerRegistration,
  updatePersonRegistration
} from "../repositories/registrationRepository";
import type { ManagerRegistrationInput, PersonRegistrationInput } from "../types/domain";

export async function listPeopleRegistrations() {
  return getPeopleRegistrations();
}

export async function registerPerson(input: PersonRegistrationInput) {
  return createPersonRegistration(input);
}

export async function editPerson(id: number, input: PersonRegistrationInput) {
  return updatePersonRegistration(id, input);
}

export async function removePerson(id: number) {
  return deletePersonRegistration(id);
}

export async function listManagerRegistrations() {
  return getManagerRegistrations();
}

export async function registerManager(input: ManagerRegistrationInput) {
  return createManagerRegistration(input);
}

export async function editManager(id: number, input: ManagerRegistrationInput) {
  return updateManagerRegistration(id, input);
}

export async function removeManager(id: number) {
  return deleteManagerRegistration(id);
}
