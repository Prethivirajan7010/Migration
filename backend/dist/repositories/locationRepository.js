"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLocations = getLocations;
const mockStore_1 = require("../data/mockStore");
const LocationInsightModel_1 = require("../models/LocationInsightModel");
const queryRunner_1 = require("./queryRunner");
function mapLocation(document) {
    return {
        id: parseInt(String(document._id).slice(-6), 16) || Date.now(),
        area: document.area,
        city: document.city,
        activeJobs: Number(document.activeJobs),
        demand: document.demand,
        notes: document.notes
    };
}
async function getLocations(city) {
    return (0, queryRunner_1.executeQuery)(async () => {
        const query = city ? { city: { $regex: city, $options: "i" } } : {};
        const result = await LocationInsightModel_1.LocationInsightModel.find(query).sort({ activeJobs: -1 }).lean();
        return result.map(mapLocation);
    }, () => mockStore_1.locations.filter((item) => !city || item.city.toLowerCase().includes(city.toLowerCase())));
}
