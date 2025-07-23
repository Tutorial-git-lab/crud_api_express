import express from "express";
const app = express();
const port = 3000;
import connectDB from "./db/connectdb.js";
const DATABASE_URL = process.env.DATABASE_URL || "mongodb://localhost:27017";
import route from "./routes/route.js";
//database connection
connectDB(DATABASE_URL);

app.use(express.json());

//route
app.use("/", route);
app.listen(port, () => {
  console.log(`server is runing at port :${port}`);
});
