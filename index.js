import express from "express"
import connectDB from "./configs/database.js"
import cookieParser from "cookie-parser";
import env from "./configs/envConfig.js"; 
import dotenv from "dotenv"
import bookRouter from "./routes/bookRoutes.js"
import userRouter from "./routes/userRoutes.js"
import handleError from "./middleware/errorHandler.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(handleError)

const port = env.PORT || 3000;

app.get('/', async (req, res) => {
    try {
        return res.json({ message: "server is running fine" })
    } catch (error) {
        console.log(error.message);
        return res.json(error.message)
    }
})


app.use("/api/v1/books", bookRouter);
app.use("/api/v1/users", userRouter);

connectDB();

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
})
