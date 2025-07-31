import customerModel from "../models/customerModel.js";

const getAllRecord = async (req, res) => {
  try {
    const data = await customerModel.find({});
    res.send(data);
  } catch (error) {
    console.log(error.message);
  }
};

const createNewRecord = async (req, res) => {
  try {
    const { name, email, password, mobile, address } = req.body;

    const data = await customerModel({
      name: name,
      email: email,
      password: password,
      mobile: mobile,
      address: address,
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
    const result = await customerModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );
    res.send(result);
  } catch (error) {
    console.log(error.message);
  }
};

const deleteRecordById = async (req, res) => {
  try {
    const result = await customerModel.findByIdAndDelete(req.params.id);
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
