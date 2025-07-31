import "./auth/googleAuth.js";
import express from "express";
import session from "express-session";
import passport from "passport";
// import authRouter from "./routes/authRouter.js";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db/connectdb.js";
import roleRoute from "./routes/roleRoute.js";
import userRoute from "./routes/userRoute.js";
import userRoleRoute from "./routes/userRoleRoute.js";
import customerRoute from "./routes/customerRoute.js";

dotenv.config();
const app = express();
const port = 5000;
const DATABASE_URL = process.env.DATABASE_URL || "mongodb://localhost:27017";
// Connect MongoDB
connectDB(DATABASE_URL);

// Middlewares
// allow requests from different origins (e.g., React)
app.use(express.json());

// app.use("/auth", authRouter);

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
if (!process.env.SESSION_SECRET) {
  console.error("❌ SESSION_SECRET is missing in .env");
  process.exit(1);
}

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
  })
);

app.use(passport.initialize());
app.use(passport.session());

// Auth routes
app.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

app.get(
  "/auth/google/callback",
  passport.authenticate("google", {
    successRedirect: "/profile",
    failureRedirect: "/auth/failure",
  })
);

app.get("/auth/failure", (req, res) => {
  res.send("Failed to authenticate..");
});

app.get("/profile", (req, res) => {
  if (req.isAuthenticated()) {
    res.send(req.user);
  } else {
    res.redirect("/auth/google");
  }
});

app.get("/auth/check", (req, res) => {
  if (req.isAuthenticated()) {
    res.json({
      status: "Authenticated ✅",
      user: req.user,
    });
  } else {
    res.status(401).json({
      status: "Not Authenticated ❌",
    });
  }
});
app.get("/logout", (req, res) => {
  req.logout(() => {
    res.redirect("/");
  });
});
// Routes
app.use("/api/user", userRoute);
app.use("/api/role", roleRoute);
app.use("/api/userRole", userRoleRoute);
app.use("/api/customer", customerRoute);
// Start Server
app.listen(port, () => {
  console.log(`Server is running at port: ${port}`);
});
