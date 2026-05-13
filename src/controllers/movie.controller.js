import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Movie } from "../models/movie.model.js";
import https from "https";

// @desc    Get all movies (with pagination & filtering)
// @route   GET /api/v1/movies
// @access  Public/Protected
export const getMovies = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, category, genre, q } = req.query;
  const query = {};

  if (category) query.category = category;
  if (genre) query.genre = genre;
  if (q) {
    query.title = { $regex: q, $options: "i" };
  }

  const movies = await Movie.find(query)
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .exec();

  const count = await Movie.countDocuments(query);

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        movies,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        total: count,
      },
      "Movies fetched successfully"
    )
  );
});

// @desc    Get trending movies
// @route   GET /api/v1/movies/trending
// @access  Public
export const getTrendingMovies = asyncHandler(async (req, res) => {
  const movies = await Movie.find({ isTrending: true }).limit(10);
  return res.status(200).json(new ApiResponse(200, movies, "Trending movies fetched"));
});

// @desc    Get single movie details
// @route   GET /api/v1/movies/:id
// @access  Protected
export const getMovieById = asyncHandler(async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  
  if (!movie) {
    throw new ApiError(404, "Movie not found");
  }

  // Increment view count
  movie.views += 1;
  await movie.save();

  return res.status(200).json(new ApiResponse(200, movie, "Movie details fetched"));
});

// @desc    Stream movie securely (Proxy to hide actual URL and prevent direct download)
// @route   GET /api/v1/movies/:id/stream
// @access  Protected
export const streamMovie = asyncHandler(async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  
  if (!movie || !movie.videoUrl) {
    throw new ApiError(404, "Movie or video stream not found");
  }

  // NOTE: True anti-screen recording requires DRM (Widevine, FairPlay) via a service like AWS MediaConvert.
  // This proxy prevents users from seeing the actual video URL in network inspector.
  
  // Anti-caching and security headers
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");

  // Block direct browser navigation (forces video to be played inside the app player)
  const secFetchDest = req.headers["sec-fetch-dest"];
  if (secFetchDest && secFetchDest !== "video" && secFetchDest !== "empty") {
    return res.status(403).send("Direct URL access not allowed.");
  }

  const videoUrl = movie.videoUrl;

  const options = {
    headers: {
      // Forward the Range header to support seeking in the video player
      ...(req.headers.range && { Range: req.headers.range }),
    },
  };

  https.get(videoUrl, options, (streamRes) => {
    // Forward the headers to the client
    res.writeHead(streamRes.statusCode, streamRes.headers);
    streamRes.pipe(res);
  }).on("error", (err) => {
    console.error("Stream Proxy Error:", err);
    res.status(500).send("Error streaming video");
  });
});


