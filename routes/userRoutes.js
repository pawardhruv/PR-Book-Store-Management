import express from 'express'
import UserModel from '../models/userModels.js'; // User -> UserModel
import { signupUser, signinUser } from "../controllers/userControllers.js" // registerUser -> signupUser, loginUser -> signinUser
import { checkUser } from '../middleware/validationMiddleware.js'; // validateUser -> checkUser

const authRouter = express.Router(); // router -> authRouter

authRouter.post("/signup", checkUser, signupUser); // register -> signup
authRouter.post("/signin", signinUser); // login -> signin

export default authRouter;