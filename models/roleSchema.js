import mongoose from "mongoose";

const roleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
});

//model
const roleModel = mongoose.model("role", roleSchema);
export default roleModel;
