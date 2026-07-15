// const mongoose = require("mongoose");
import mongoose from "mongoose";

const connectDB = async () => {
    try {
        // console.log("Mongo URL:", process.env.MONGODB_URL);

        await mongoose.connect(process.env.MONGODB_URL);

        console.log("DB Connected");
    } catch (err) {
        console.error("DB Error:", err);
    }
};
export default connectDB;