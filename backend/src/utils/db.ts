import mongoose from "mongoose";

const connectDB = async(uri:string) : Promise<void>=>{
    try{
        await mongoose.connect(uri);
        console.log("Mongodb connected successfully");
    }
    catch(err){
        console.error("MongoDB connection failed: ",err);
        process.exit(1);
    }
};

export default connectDB;