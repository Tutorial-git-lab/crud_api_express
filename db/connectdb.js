import mongoose from "mongoose";

const connectDB = async (DATABASE_URL) => {
  try {
    const DB_OPTIONS = {
      dbName: "crud_api_db",
      useNewUrlParser: true,
      useUnifiedTopology: true,
    };

    await mongoose.connect(DATABASE_URL, DB_OPTIONS);
    console.log("MongoDB is connected successfully.....");
  } catch (error) {
    console.log("Error while mongoDB connection:", err);
  }
};

export default connectDB;
