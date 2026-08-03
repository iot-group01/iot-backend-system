const express = require("express");
const router = express.Router();

// Route สำหรับดึงรายการอุปกรณ์ IoT ทั้งหมด
// GET /devices
router.get("/", (req, res) => {
  // ส่งข้อมูลกลับไปยัง Client ในรูปแบบ JSON
  // ปัจจุบันเป็นข้อมูลตัวอย่าง (Mock Response)
  res.json({
    message: "Get all IoT devices",
  });
});

// Export router เพื่อให้สามารถนำไปใช้งานใน app.js หรือ server.js ได้
module.exports = router;

const express = require("express");
const router = express.Router();

// Route สำหรับดึงรายการอุปกรณ์ IoT ทั้งหมด
// GET /devices
router.get("/", (req, res) => {
  // ส่งข้อมูลกลับไปยัง Client ในรูปแบบ JSON
  // ปัจจุบันเป็นข้อมูลตัวอย่าง (Mock Response)
  res.json({
    message: "Get all IoT devices",
  });
});

// Export router เพื่อให้สามารถนำไปใช้งานใน app.js หรือ server.js ได้
module.exports = router;
const express = require("express");

const router = express.Router();

// GET /devices
router.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Device list",
        devices: []
    });
});