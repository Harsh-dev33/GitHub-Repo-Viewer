import express from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();
import passport from "passport";
import session from "express-session";
import userRoutes from "./routes/user.routes.js";
import exploreRoutes from "./routes/explore.routes.js";
import authRoutes from "./routes/auth.routes.js";
import connectDb from "./db/connectDb.js";
import "./passport/github.auth.js";

const app = express();
app.use(express.json());
app.use(cors());

app.use(
  session({ secret: "keyboard cat", resave: false, saveUninitialized: false })
);
app.use(passport.initialize());
app.use(passport.session());

app.use((req, res, next) => {
  res.setHeader("Content-Security-Policy", "default-src 'self' blob: data:;");
  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/explore", exploreRoutes);

app.listen(5000, () => {
  console.log("Server is running on port 5000");
  connectDb();
});
