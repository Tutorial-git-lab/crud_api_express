import express from "express";
const app = express();
import cors from "cors";
const port = 3000;
import connectDB from "./db/connectdb.js";
const DATABASE_URL = process.env.DATABASE_URL || "mongodb://localhost:27017";
import roleRoute from "./routes/roleRoute.js";
import userRoute from "./routes/userRoute.js";
import userRoleRoute from "./routes/userRoleRoute.js";
//database connection
connectDB(DATABASE_URL);

app.use(cors());
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(express.json());
//route
app.use("/api/user", userRoute);
app.use("/api/role", roleRoute);
app.use("/api/userRole", userRoleRoute);
app.listen(port, () => {
  console.log(`server is runing at port :${port}`);
});
