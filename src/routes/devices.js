// src/routes/devices.js
const express = require("express");
const router = express.Router();

// Mock route สำหรับดึงข้อมูลอุปกรณ์ IoT ทั้งหมด
router.get("/", (req, res) => {
  res.json({ message: "Get all IoT devices" });
});

module.exports = router;
