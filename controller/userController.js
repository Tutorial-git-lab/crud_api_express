import userModel from "../models/userSchema.js";

const getAllRecord = async (req, res) => {
  try {
    const data = await userModel.find({});
    res.send(data);
  } catch (error) {
    console.log(error.message);
  }
};

const createNewRecord = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const data = await userModel({
      name: name,
      email: email,
      password: password,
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
    const result = await userModel.findByIdAndUpdate(req.params.id, req.body);
    res.send(result);
  } catch (error) {
    console.log(error.message);
  }
};

const deleteRecordById = async (req, res) => {
  try {
    const result = await userModel.findByIdAndDelete(req.params.id);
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
