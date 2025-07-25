import express from "express";
const userRoute = express.Router();
import {
  getAllRecord,
  createNewRecord,
  readRecordById,
  updateRecordById,
  deleteRecordById,
} from "../controller/userController.js";

userRoute.get("/", getAllRecord);

userRoute.post("/create", createNewRecord);

userRoute.get("/read/:id", readRecordById);

userRoute.put("/update/:id", updateRecordById);

userRoute.delete("/delete/:id", deleteRecordById);

export default userRoute;
