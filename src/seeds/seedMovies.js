import mongoose from "mongoose";
import dotenv from "dotenv";
import { Movie } from "../models/movie.model.js";
import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env variables from root directory
dotenv.config({ path: path.join(__dirname, "../../.env") });

const sampleMovies = [
  {
    title: "The Happy Dog",
    description: "A heartwarming tale of a very happy dog running around and enjoying life to the fullest.",
    genre: ["Comedy", "Family"],
    category: "Movie",
    releaseYear: 2023,
    duration: "1h 30m",
    rating: "PG",
    thumbnail: "https://res.cloudinary.com/demo/image/upload/w_400,h_600,c_fill/dog.jpg",
    banner: "https://res.cloudinary.com/demo/image/upload/w_1200,h_400,c_fill/dog.jpg",
    trailerUrl: "https://res.cloudinary.com/demo/video/upload/dog.mp4",
    videoUrl: "https://res.cloudinary.com/demo/video/upload/dog.mp4",
    cast: ["Dog", "Owner"],
    language: "English",
    isTrending: true,
  },
  {
    title: "Elephants Dream",
    description: "The world's first open movie, made entirely with open graphics software such as Blender.",
    genre: ["Animation", "Sci-Fi"],
    category: "Movie",
    releaseYear: 2006,
    duration: "10m",
    rating: "PG-13",
    thumbnail: "https://res.cloudinary.com/demo/image/upload/w_400,h_600,c_fill/sample.jpg",
    banner: "https://res.cloudinary.com/demo/image/upload/w_1200,h_400,c_fill/sample.jpg",
    trailerUrl: "https://res.cloudinary.com/demo/video/upload/elephants_dream.mp4",
    videoUrl: "https://res.cloudinary.com/demo/video/upload/elephants_dream.mp4",
    cast: ["Proog", "Emo"],
    language: "English",
    isTrending: true,
  },
  {
    title: "Kitten Playing",
    description: "A short documentary about a kitten playing with a ball of yarn.",
    genre: ["Documentary", "Family"],
    category: "TV Show",
    releaseYear: 2024,
    duration: "1 Season",
    rating: "G",
    thumbnail: "https://res.cloudinary.com/demo/image/upload/w_400,h_600,c_fill/kitten.jpg",
    banner: "https://res.cloudinary.com/demo/image/upload/w_1200,h_400,c_fill/kitten.jpg",
    trailerUrl: "https://res.cloudinary.com/demo/video/upload/kitten_playing.mp4",
    videoUrl: "https://res.cloudinary.com/demo/video/upload/kitten_playing.mp4",
    cast: ["Kitten"],
    language: "English",
    isTrending: false,
  }
];

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/netflix_backend";
    await mongoose.connect(mongoUri);
    console.log("✅ Connected to MongoDB...");

    await Movie.deleteMany();
    await User.deleteMany();
    console.log("🧹 Cleared existing movies and users...");

    // Create Admin User
    const adminPassword = await bcrypt.hash("admin123", 10);
    const adminUser = await User.create({
      name: "Super Admin",
      email: "admin@netflix.com",
      password: "admin123", // the pre-save hook handles hashing usually, so let's pass plain
      role: "ADMIN",
    });

    // Create Normal User
    const normalUser = await User.create({
      name: "Test User",
      email: "user@netflix.com",
      password: "user123",
      role: "USER",
    });

    console.log("👤 Created sample Admin and User!");

    await Movie.insertMany(sampleMovies);
    console.log("🎬 Inserted Cloudinary demo sample movies!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding DB:", error);
    process.exit(1);
  }
};

seedDB();
