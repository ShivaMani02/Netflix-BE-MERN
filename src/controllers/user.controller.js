import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { User } from "../models/user.model.js";

// @desc    Toggle movie in watchlist
// @route   POST /api/v1/users/watchlist/:movieId
// @access  Private
export const toggleWatchlist = asyncHandler(async (req, res) => {
  const { movieId } = req.params;
  const user = await User.findById(req.user._id);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const isIncluded = user.watchlist.includes(movieId);

  if (isIncluded) {
    user.watchlist = user.watchlist.filter((id) => id.toString() !== movieId);
  } else {
    user.watchlist.push(movieId);
  }

  await user.save();

  return res
    .status(200)
    .json(new ApiResponse(200, { watchlist: user.watchlist }, "Watchlist updated"));
});

// @desc    Get user watchlist
// @route   GET /api/v1/users/watchlist
// @access  Private
export const getWatchlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate("watchlist");
  
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return res.status(200).json(new ApiResponse(200, user.watchlist, "Watchlist fetched"));
});

// @desc    Update continue watching
// @route   POST /api/v1/users/continue-watching
// @access  Private
export const updateContinueWatching = asyncHandler(async (req, res) => {
  const { movieId, timestamp } = req.body;
  const user = await User.findById(req.user._id);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  // Check if movie already in continue watching
  const existingIndex = user.continueWatching.findIndex(
    (item) => item.movie.toString() === movieId
  );

  if (existingIndex > -1) {
    user.continueWatching[existingIndex].timestamp = timestamp;
  } else {
    user.continueWatching.push({ movie: movieId, timestamp });
  }

  await user.save();

  return res.status(200).json(new ApiResponse(200, {}, "Continue watching updated"));
});
