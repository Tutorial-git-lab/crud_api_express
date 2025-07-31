import express from "express";
import {
  createNewRecord,
  deleteRecordById,
  getAllRecord,
  readRecordById,
  updateRecordById,
} from "../controller/customerController.js";
const customerRoute = express.Router();

customerRoute.get("/", getAllRecord);

customerRoute.post("/create", createNewRecord);

customerRoute.get("/read/:id", readRecordById);

customerRoute.put("/update/:id", updateRecordById);

customerRoute.delete("/delete/:id", deleteRecordById);

export default customerRoute;
