
import express from "express";
import cors from 'cors'
import { IsAuthenticated } from "./middleware/AuthMiddleware.js";
import logger from "./utils/logger.js"
import dotenv from "dotenv";
import connectDB from "./config/DBConnection.js";
import User from "./model/user.model.js";
dotenv.config()
const app = express();

const PORT = process.env.PORT;

app.use(cors('*'));
app.use(express.json())
app.set('etag', false);

app.get("", (req, res) => { });


app.post("/users", async (req, res) => {
    try {
        //const data = req.body;
        console.log(req.body)
        const user = await User.create(req.body);
        res.status(201).json({ success: true, message: "Data saved correctly", data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});


const startServer = () => {
    app.listen(PORT, async () => {
        logger.info("My test server is starting and listening on port: http://localhost:" + PORT)
        await connectDB();
    });
}
startServer();