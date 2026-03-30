"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireRoles = requireRoles;
function requireRoles(...allowedRoles) {
    return (req, res, next) => {
        const role = String(req.headers["x-user-role"] || "").toLowerCase();
        if (!role || !allowedRoles.includes(role)) {
            res.status(403).json({ message: "You do not have permission to perform this action." });
            return;
        }
        next();
    };
}
