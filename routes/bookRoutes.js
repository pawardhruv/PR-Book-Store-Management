import express from "express";
import BookModel from "../models/bookModels.js"; // Book -> BookModel
import { createBook, getAllBooks, removeBook, updateBook, findBook } from "../controllers/bookControllers.js"; 
import { checkBookData } from "../middleware/validationMiddleware.js"; // validateBook -> checkBookData

const bookRouter = express.Router(); // router -> bookRouter

// New book add karne ke liye
bookRouter.post("/add", checkBookData, createBook); // /books -> /add

// Saari books get karne ke liye
bookRouter.get("/list", getAllBooks); // /books -> /list

// Book search karne ke liye
bookRouter.get("/find", findBook); // /search -> /find

// Book delete karne ke liye
bookRouter.delete("/delete/:title", removeBook); // /book/:title -> /delete/:title

// Book update karne ke liye
bookRouter.put("/update/:id", updateBook); // /books/:id -> /update/:id

export default bookRouter;