"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const messages_1 = require("../constants/messages");
function errorHandler(error, _req, res, _next) {
    console.error(error);
    res.status(500).json({ message: messages_1.httpMessages.serverError });
}
