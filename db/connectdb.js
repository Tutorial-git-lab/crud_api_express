import mongoose from "mongoose";

const connectDB = async (DATABASE_URL) => {
  try {
    const DB_OPTIONS = {
      dbName: "crud_api_db",
    };

    await mongoose.connect(DATABASE_URL, DB_OPTIONS);
    console.log("connection successfully");
  } catch (error) {
    console.log(error.message);
  }
};

export default connectDB;
