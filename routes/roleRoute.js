import express from "express";
import {
  createNewRecord,
  deleteRecordById,
  getAllRecord,
  readRecordById,
  updateRecordById,
} from "../controller/roleController.js";
const roleRoute = express.Router();

roleRoute.get("/", getAllRecord);

roleRoute.post("/create", createNewRecord);

roleRoute.get("/read/:id", readRecordById);

roleRoute.put("/update/:id", updateRecordById);

roleRoute.delete("/delete/:id", deleteRecordById);

export default roleRoute;
