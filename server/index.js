import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import axios from "axios";
import cors from "cors";
import Weather from "./models/Weather.js";

dotenv.config();

const app = express();
app.use(cors());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB error:", err));

app.get("/weather/:city", async (req, res) => {
  try {
    const city = req.params.city;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.API_KEY}`;
    const response = await axios.get(url);

    const weatherData = {
      city: response.data.name,
      temperature: response.data.main.temp.toString(),
      condition: response.data.weather[0].main
    };

    // ✅ SAVE TO MONGODB
    const newWeather = new Weather(weatherData);
    await newWeather.save();

    res.json(weatherData);
  } catch (error) {
    console.log("ERROR:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch weather" });
  }
});

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5000}`);
});
  