import mongoose from "mongoose";

const weatherSchema = new mongoose.Schema({
  city: String,
  temperature: String,
  condition: String,
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Weather", weatherSchema);
