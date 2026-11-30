// import express from "express";
// import mongoose from "mongoose";
// import studentRoutes from "./routes/studentform.js";
// import adminloginRoutes from "./routes/adminlogin.js";
// import dotenv from "dotenv";
// import cors from "cors";
// import cookieParser from "cookie-parser";
// dotenv.config();

// const app = express();
// app.use(
//   cors({
//     origin: ["http://localhost:5173","https://ephemeral-cannoli-5f809a.netlify.app"],
//     credentials: true,
//   })
// );
// app.use(express.json());
// app.use(cookieParser());
// // Database Connection
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => console.log("Connected to MongoDB"))
//   .catch((err) => console.log(err));

// // Use Routes
// app.use("/api/students", studentRoutes);
// app.use("/api/adminlogin", adminloginRoutes);

// app.listen(process.env.PORT || 5000, () => {
//   console.log("Server running on port 5000");
// });

import express from "express";
import mongoose from "mongoose";
import studentRoutes from "./routes/studentform.js";
import adminloginRoutes from "./routes/adminlogin.js";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
dotenv.config();

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "https://ephemeral-cannoli-5f809a.netlify.app",
  "https://fees-portalexcel.vercel.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (mobile apps, curl, Postman)
      if (!origin) return callback(null, true);

      if (
        allowedOrigins.includes(origin) ||
        /\.vercel\.app$/.test(origin) // preview deployments
      ) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());
app.use(cookieParser());

// Database Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));

// Use Routes
app.use("/api/students", studentRoutes);
app.use("/api/adminlogin", adminloginRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});