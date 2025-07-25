import mongoose from "mongoose";

const userRoleSchema = new mongoose.Schema({
  userId: {
    type: Number,
    required: true,
  },
  roleId: {
    type: Number,
    required: true,
  },
});

//model
const userRoleModel = mongoose.model("userRole", userRoleSchema);
export default userRoleModel;
