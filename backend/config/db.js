import mongoose from "mongoose";

const connectDB=async()=>{
    const uri=process.env.MONGO_URL;
    if(!uri){
        throw new Error("MongoDB connection string is not defined in the environment variables.");
    }
    await mongoose.connect(uri);
    console.log("MongoDB connected successfully");
}
export default connectDB;
