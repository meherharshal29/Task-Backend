const mongoose = require("mongoose");

const pricingSchema = new mongoose.Schema({
  fullDay: { type: Boolean, default: false },
  fullDayPrice: { type: Number, default: 0 }, 
  checkIn: { type: String, default: '' },
  checkOut: { type: String, default: '' },
  
  mealsOffered: { type: Boolean, default: false },
  
  breakfastAvailable: { type: Boolean, default: false },
  breakfast: { type: String, default: '' }, 

  lunchAvailable: { type: Boolean, default: false },
  lunch: { type: String, default: '' }, 

  dinnerAvailable: { type: Boolean, default: false },
  dinner: { type: String, default: '' }, 

  hiTeaAvailable: { type: Boolean, default: false },
  hiTea: { type: String, default: '' }, 
}, { timestamps: true });

module.exports = mongoose.model("Pricing", pricingSchema);
