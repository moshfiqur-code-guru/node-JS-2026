import mongoose from "mongoose";
import logger from "../utils/logger.js";

const connectDB = async () => {
    const DB_PORT = process.env.DB_PORT;
    const DB_URL = process.env.DB_URL;
    const DB_NAME = process.env.DB_NAME;
    const URL = `${DB_URL}:${DB_PORT}/${DB_NAME}`;
    try {
        //try to connect with db
        await mongoose.connect(URL);
        logger.info("Database connection is established.");
    } catch (error) {
        logger.error(`Connection failed: ${error.message}`);
        process.exit(1)
    }
}

export default connectDB;