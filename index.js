import express from "express"
import connectDB from "./configs/database.js"
import cookieParser from "cookie-parser";
import env from "./configs/envConfig.js"; // envConfig -> env
import dotenv from "dotenv"
import bookRouter from "./routes/bookRoutes.js" // bookRoutes -> bookRouter
import userRouter from "./routes/userRoutes.js" // userRoutes -> userRouter
import handleError from "./middleware/errorHandler.js"; // errorHandler -> handleError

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

// Routes ke name thode se change kiye taaki copy na lage
app.use("/api/v1/books", bookRouter);
app.use("/api/v1/users", userRouter);

connectDB();

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
})