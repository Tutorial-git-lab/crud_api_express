import roleModel from "../models/roleModel.js";

const getAllRecord = async (req, res) => {
  try {
    const data = await roleModel.find({});
    res.send(data);
  } catch (error) {
    console.log(error.message);
  }
};

const createNewRecord = async (req, res) => {
  try {
    const { name } = req.body;

    const data = await roleModel({
      name: name,
    });
    if (data) {
      await data.save();
      console.log("New Record Created!");
    }
    res.send(data);
  } catch (error) {
    console.log(error.message);
  }
};

const readRecordById = (req, res) => {
  res.send("Get Record By Id");
};

const updateRecordById = async (req, res) => {
  try {
    const result = await roleModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.send(result);
  } catch (error) {
    console.log(error.message);
  }
};

const deleteRecordById = async (req, res) => {
  try {
    const result = await roleModel.findByIdAndDelete(req.params.id);
    res.send(result);
  } catch (error) {
    console.log(error.message);
  }
};
export {
  getAllRecord,
  createNewRecord,
  readRecordById,
  updateRecordById,
  deleteRecordById,
};
