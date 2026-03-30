"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
router.post("/login", (req, res) => {
    const { username, mobileNumber, language, loginType } = req.body;
    if (loginType !== "google" && !username && !mobileNumber) {
        return res.status(400).json({ message: "Username or mobile number is required." });
    }
    return res.json({
        message: "Login request accepted",
        user: {
            id: "user-101",
            name: username || "Field User",
            mobileNumber: mobileNumber || null,
            language: language || "English",
            loginType: loginType || "manual"
        }
    });
});
exports.default = router;
