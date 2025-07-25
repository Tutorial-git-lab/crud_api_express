import express from "express";
import {
  createNewRecord,
  deleteRecordById,
  getAllRecord,
  readRecordById,
  updateRecordById,
} from "../controller/userRoleController.js";

const userRoleRoute = express.Router();

userRoleRoute.get("/", getAllRecord);

userRoleRoute.post("/create", createNewRecord);

userRoleRoute.get("/read/:id", readRecordById);

userRoleRoute.put("/update/:id", updateRecordById);

userRoleRoute.delete("/delete/:id", deleteRecordById);

export default userRoleRoute;
