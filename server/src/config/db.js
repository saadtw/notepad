import mongoose from "mongoose"

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("connection to db success")
    } catch (error) {
        console.log(error);
        console.log("connection to db failed");
        process.exit(1);
    }
}