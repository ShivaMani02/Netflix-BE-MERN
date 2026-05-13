import mongoose, { Schema } from "mongoose";

const movieSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      index: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    genre: [
      {
        type: String,
        required: true,
      },
    ],
    category: {
      type: String, // e.g., Movie, TV Show
      required: true,
    },
    releaseYear: {
      type: Number,
      required: true,
    },
    duration: {
      type: String, // e.g., "1h 45m" or "3 Seasons"
      required: true,
    },
    rating: {
      type: String, // e.g., "PG-13", "R", "TV-MA"
      required: true,
    },
    thumbnail: {
      type: String, // Cloudinary URL
      required: true,
    },
    banner: {
      type: String, // Cloudinary URL
      required: true,
    },
    trailerUrl: {
      type: String, // YouTube URL or similar
    },
    videoUrl: {
      type: String, // Video stream URL
      required: true,
    },
    cast: [
      {
        type: String,
      },
    ],
    language: {
      type: String,
      default: "English",
    },
    isTrending: {
      type: Boolean,
      default: false,
      index: true,
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export const Movie = mongoose.model("Movie", movieSchema);
