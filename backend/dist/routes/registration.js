"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
router.post("/people", (req, res) => {
    res.status(201).json({
        message: "People registration created",
        data: req.body
    });
});
router.post("/manager", (req, res) => {
    res.status(201).json({
        message: "Manager registration created",
        data: req.body
    });
});
exports.default = router;
