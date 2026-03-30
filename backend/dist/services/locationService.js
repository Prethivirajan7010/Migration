"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listLocations = listLocations;
const locationRepository_1 = require("../repositories/locationRepository");
async function listLocations(city) {
    return (0, locationRepository_1.getLocations)(city);
}
