import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
dotenv.config({ path: "./env" });
const app = express();

// 1. CORS Configuration
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);

// 2. Common Middlewares
app.use(express.json({ limit: "16kb" })); // Body parser (JSON)
app.use(express.urlencoded({ extended: true, limit: "16kb" })); // URL parser
app.use(express.static("public")); // To store static assets like images/pdfs
app.use(cookieParser()); // To access/set user cookies safely

// 3. Routes Import (Import your routers here later)
import userRouter from "./routes/user.routes.js";

// 4. Routes Declaration
app.use("/api/v1/users", userRouter);

export { app };
