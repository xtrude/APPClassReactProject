const express = require("express");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, regNumber, department, event } = req.body;
    if ([name, regNumber, department, event].some(
      value => typeof value !== "string" || !value.trim()
    )) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const registrations = req.app.locals.db.collection("registrations");
    const newRegistration = {
      name: name.trim(),
      regNumber: regNumber.trim(),
      department: department.trim(),
      event: event.trim(),
      createdAt: new Date()
    };
    const result = await registrations.insertOne(newRegistration);
    res.status(201).json({
      message: "Registration saved successfully",
      id: result.insertedId
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to save registration" });
  }
});

router.get("/", async (req, res) => {
  try {
    const registrations = req.app.locals.db.collection("registrations");
    const students = await registrations.find({})
      .sort({ createdAt: -1 }).toArray();
    res.status(200).json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to retrieve registrations" });
  }
});

module.exports = router;
