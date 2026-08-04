import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Pronunciation from "../models/Pronunciation.js";

const BASE_URL = "http://localhost:5000/public/audio";

const seed = async () => {
  try {
    await connectDB();

    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    await Pronunciation.deleteMany({});

    const data = letters.map(letter => ({
      letter,
      audioUrl: `${BASE_URL}/${letter.toLowerCase()}.mp3`
    }));

    await Pronunciation.insertMany(data);

    console.log("✅ Pronunciation seeded successfully");

    mongoose.connection.close();
  } catch (err) {
    console.error(err);
    mongoose.connection.close();
  }
};

seed();