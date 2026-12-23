import express from "express";
import cors from 'cors'
import logger from "./utils/logger.js"
import userRouter from "./routes/user.routes.js"
import { errorHandler, notFound } from "./middleware/error.middleware.js";
const app = express();

app.use(cors('*'));
app.use(express.json())
app.set('etag', false);


app.use("/api/users", userRouter)
app.use(notFound);
app.use(errorHandler)

const listen = async (port) => {
    app.listen(port, async () => {
        logger.info("My test server is starting and listening on port: http://localhost:" + port)
    });
}


export default listen;