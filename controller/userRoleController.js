import userRoleModel from "../models/userRoleSchema.js";

const getAllRecord = async (req, res) => {
  try {
    const data = await userRoleModel.find({});
    res.send(data);
  } catch (error) {
    console.log(error.message);
  }
};

const createNewRecord = async (req, res) => {
  try {
    const { userId, RoleId } = req.body;

    const data = await userRoleModel({
      userId: userId,
      RoleId: RoleId,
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
    const result = await userRoleModel.findByIdAndUpdate(
      req.params.id,
      req.body
    );
    res.send(result);
  } catch (error) {
    console.log(error.message);
  }
};

const deleteRecordById = async (req, res) => {
  try {
    const result = await userRoleModel.findByIdAndDelete(req.params.id);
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
