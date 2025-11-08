const express = require("express");
const router = express.Router();
const Pricing = require("../models/pricing");

//  Add new pricing data
router.post("/add", async (req, res) => {
  try {
    const pricing = new Pricing(req.body);
    await pricing.save();
    res.status(201).json({
      message: "✅ Pricing data saved successfully",
      data: pricing,
    });
  } catch (error) {
    res.status(400).json({ message: "❌ Error saving pricing", error });
  }
});

//  Get all pricing data
router.get("/", async (req, res) => {
  try {
    const pricingData = await Pricing.find();
    res.status(200).json(pricingData);
  } catch (error) {
    res.status(500).json({ message: "❌ Error fetching data", error });
  }
});

//  Delete a record
router.delete("/:id", async (req, res) => {
  try {
    await Pricing.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "✅ Pricing deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "❌ Error deleting record", error });
  }
});

module.exports = router;
