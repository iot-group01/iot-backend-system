// src/models/sensor.js
a = onabort;
// Mock data สำหรับเซ็นเซอร์
const sensors = [
  { id: 1, type: "Temperature", value: 25.5 },
  { id: 2, type: "Humidity", value: 60 },
];

const getSensors = () => {
  return sensors;
};

module.exports = { getSensors };
