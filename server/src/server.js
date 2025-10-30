import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

import notesRoutes from "./Routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
// import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const __dirname = path.resolve();

// Middleware
app.use(express.json());

// Allow CORS only in development
if (process.env.NODE_ENV !== "production") {
  app.use(cors());
}

// app.use(rateLimiter);

// API Routes
app.use("/api/notes", notesRoutes);

// ---------- Serve Frontend in Production ----------
if (process.env.NODE_ENV === "production") {
  // Serve the built React app (copied into /app/server/client-build in Dockerfile)
  app.use(express.static(path.join(__dirname, "client-build")));

  // Fallback for SPA routes
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "client-build", "index.html"));
  });
}
// ---------------------------------------------------

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Server running on port: ${PORT}`);
  });
});

// import express from "express";
// import cors from "cors";
// import dotenv from 'dotenv';
// import path from "path";

// import notesRoutes from "./Routes/notesRoutes.js";
// import { connectDB } from "./config/db.js";
// // import rateLimiter from "./middleware/rateLimiter.js";

// dotenv.config();
// const app = express();
// const PORT = process.env.PORT || 5001;
// const __dirname = path.resolve();

// app.use(express.json());

// if(process.env.NODE_ENV !== "production"){
//     app.use(cors());
// }

// // app.use(rateLimiter);

// app.use("/api/notes",notesRoutes);

// if(process.env.NODE_ENV === "production") {
//     app.use(express.static(path.join(__dirname,"../Frontend/dist")))

//     app.get("*", (req,res) => {
//     res.sendFile(path.join(__dirname,"../Frontend","dist","index.html"))
// })
// }

// connectDB().then(()=>{
//     app.listen(PORT, () => {
//         console.log("Server started on port: 5001")
//     })
// })