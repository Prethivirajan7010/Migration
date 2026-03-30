"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLocationsController = getLocationsController;
const locationService_1 = require("../services/locationService");
async function getLocationsController(req, res) {
    const city = typeof req.query.city === "string" ? req.query.city : undefined;
    const locations = await (0, locationService_1.listLocations)(city);
    res.json(locations);
}
