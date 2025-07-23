import express from "express";
const route = express.Router();
import {
  getAllRecord,
  createNewRecord,
  readRecordById,
  updateRecordById,
  deleteRecordById,
} from "../controller/crudController.js";

route.get("/", getAllRecord);

route.post("/create", createNewRecord);

route.get("/read/:id", readRecordById);

route.put("/update/:id", updateRecordById);

route.delete("/delete/:id", deleteRecordById);

export default route;
