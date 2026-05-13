import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Movie } from "../models/movie.model.js";

// @desc    Upload a new movie (Handles video/image files via Cloudinary Multer)
// @route   POST /api/v1/admin/movies
// @access  Private/Admin
export const uploadMovie = asyncHandler(async (req, res) => {
  const { title, description, category, releaseYear, duration, rating, language, isTrending } = req.body;
  let { genre, cast } = req.body;

  if ([title, description, category, releaseYear, duration, rating].some((field) => !field)) {
    throw new ApiError(400, "All required fields must be provided");
  }

  // Parse arrays if they are sent as strings
  if (typeof genre === "string") genre = genre.split(",").map((i) => i.trim());
  if (typeof cast === "string") cast = cast.split(",").map((i) => i.trim());

  // Check for uploaded files
  const thumbnailLocalPath = req.files?.thumbnail?.[0]?.path;
  const bannerLocalPath = req.files?.banner?.[0]?.path;
  const trailerLocalPath = req.files?.trailer?.[0]?.path;
  const videoLocalPath = req.files?.video?.[0]?.path;

  if (!thumbnailLocalPath || !bannerLocalPath || !videoLocalPath) {
    throw new ApiError(400, "Thumbnail, Banner, and Video files are strictly required");
  }

  // Files are already uploaded to Cloudinary by multer-storage-cloudinary, so req.files path is the Cloudinary URL
  const movie = await Movie.create({
    title,
    description,
    genre,
    category,
    releaseYear,
    duration,
    rating,
    thumbnail: thumbnailLocalPath,
    banner: bannerLocalPath,
    trailerUrl: trailerLocalPath || "", // Optional
    videoUrl: videoLocalPath,
    cast,
    language,
    isTrending: isTrending === "true" || isTrending === true,
  });

  if (!movie) {
    throw new ApiError(500, "Failed to create movie in database");
  }

  return res.status(201).json(new ApiResponse(201, movie, "Movie uploaded and created successfully"));
});

// @desc    Update a movie details
// @route   PUT /api/v1/admin/movies/:id
// @access  Private/Admin
export const updateMovie = asyncHandler(async (req, res) => {
  const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!movie) {
    throw new ApiError(404, "Movie not found");
  }

  return res.status(200).json(new ApiResponse(200, movie, "Movie updated successfully"));
});

// @desc    Delete a movie
// @route   DELETE /api/v1/admin/movies/:id
// @access  Private/Admin
export const deleteMovie = asyncHandler(async (req, res) => {
  const movie = await Movie.findByIdAndDelete(req.params.id);

  if (!movie) {
    throw new ApiError(404, "Movie not found");
  }

  return res.status(200).json(new ApiResponse(200, {}, "Movie deleted successfully"));
});
