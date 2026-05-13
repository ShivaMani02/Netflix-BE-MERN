# Netflix Backend API

A complete Backend-Only MERN Netflix Clone API built using Node.js, Express.js, MongoDB, and Mongoose. It incorporates clean architecture, modular folder structure, and production-level practices!

## 🚀 Key Features

- **Authentication**: Secure JWT-based Authentication (User & Admin Roles).
- **Movie Browsing**: Get all movies, trending movies, search with pagination, and more.
- **Secure Video Streaming**: A proxy streaming system (`/stream`) that blocks direct browser navigation, disables video file caching, and masks the actual origin video URL to deter casual downloading.
- **User Engagement**: Add movies to a watchlist and continue watching features.
- **Admin Architecture**: A dedicated `admin.controller.js` and `admin.routes.js`. Admins can upload video files and images natively using `multer` configured to upload directly to Cloudinary (`resource_type: "auto"` supports `.mp4` and `.mkv`).
- **Automated Seeding**: Quick testing functionality using Cloudinary's official demo videos. Also seeds an Admin and Test User automatically.
- **Security Integrations**: Rate Limiting (`express-rate-limit`), HTTP Header security (`helmet`), and CORS configurations.

## 🛠️ Tech Stack
- **Runtime & Framework**: Node.js & Express.js
- **Database**: MongoDB & Mongoose
- **Auth**: JWT & bcryptjs
- **Cloud Storage**: Cloudinary (integrated via `multer`)
- **Other Utils**: express-validator, morgan, cookie-parser

## 📁 Folder Structure

```
backend/
│── src/
│   ├── config/          # Database and Cloudinary configurations
│   ├── controllers/     # Handlers for Routes (Auth, Movie, User)
│   ├── models/          # Mongoose Schema Definitions
│   ├── routes/          # Express Routers
│   ├── middleware/      # JWT verifier, Global Error handler, Multer
│   ├── utils/           # Helper classes (ApiError, ApiResponse, asyncHandler)
│   ├── seeds/           # Seed Scripts (seedMovies.js)
│   └── app.js           # Core Express App logic
│
│── server.js            # Entry Point Server file
│── package.json
│── .env.example
│── README.md
```

## ⚙️ Setup & Installation

1. **Clone the project / Navigate to Directory**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Set up Environment Variables**:
   Duplicate `.env.example`, rename it to `.env`, and fill in the blanks (MongoDB string, JWT secrets, Cloudinary details).
4. **Seed the Database**:
   Insert sample movies with actual working Cloudinary video URLs!
   ```bash
   npm run seed
   ```
5. **Start the development server**:
   ```bash
   npm run dev
   ```

## 🧪 Postman Testing (Automated!)
A Postman Collection (`Netflix_Backend_API_Postman_Collection.json`) is included in the root folder.
- **Auto-Token**: Simply use the `Login` or `Admin Login` routes in the Postman collection. The tests script automatically saves the `accessToken` into Postman's Collection Variables. You don't have to manually copy-paste the token for protected routes!
- **Testing Admin Upload**: Use the `Admin -> Upload Movie (Multipart Form)` request. In the Body tab, select the files for `thumbnail`, `banner`, and `video` to upload a real movie to Cloudinary securely.

## ☁️ Deployment (Render / Railway)
1. Push your code to a GitHub repository.
2. Sign in to Render or Railway.
3. Create a new Web Service and link your GitHub repo.
4. Set the Build Command: `npm install`
5. Set the Start Command: `npm start`
6. Add all the environment variables from your `.env` file to the platform's environment variables section.
7. Deploy!

## 🔐 A Note on Secure Streaming
The `/api/v1/movies/:id/stream` route acts as a **Proxy Server**. 
- The client requests the video from the backend.
- The backend securely streams chunks via `https` from the real cloud URL.
- This prevents the client from ever seeing the actual `videoUrl` in the browser dev tools, and prevents direct linking/downloads via the address bar. (Real DRM like Widevine/FairPlay is needed to prevent high-end screen recording software).
