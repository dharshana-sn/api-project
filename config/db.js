import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('DB is connected');
    } catch (err) {
        console.log('Unable to connect to the DB', err);
        process.exit(1);
    }
};

export default connectDB;