import BookModel from "../models/bookModels.js";

// New book add karne ke liye
export const createBook = async (req, res) => {
    try {
        const newBook = await BookModel.create(req.body);
        return res.status(201).json({ message: "New book record created", data: newBook });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

// Saari books fetch karne ke liye
export const getAllBooks = async (req, res) => {
    try {
        const bookList = await BookModel.find();
        return res.status(200).json({ total: bookList.length, books: bookList });
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
};

// Title se book search karne ke liye
export const findBook = async (req, res) => {
    try {
        const queryTitle = req.query.title;
        const matchingBooks = await BookModel.find({
            bookTitle: { 
                $regex: queryTitle, 
                $options: "i" 
            }
        });
        return res.status(200).json(matchingBooks);
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
};

// Title match karke delete karne ke liye
export const removeBook = async (req, res) => {
    try {
        const TargetTitle = req.params.title;
        const deletedRecord = await BookModel.findOneAndDelete({ bookTitle: TargetTitle });

        if (!deletedRecord) {
            return res.status(404).json({ message: "Requested book does not exist" });
        }
        return res.status(200).json({ message: "Book removed successfully", details: deletedRecord });
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
};

// ID se book update karne ke liye
export const updateBook = async (req, res) => {
    try {
        const bookId = req.params.id;
        const updatedRecord = await BookModel.findByIdAndUpdate(
            bookId,
            req.body,
            { new: true }
        );

        if (!updatedRecord) {
            return res.status(404).json({ message: "No book found with this ID" });
        }
        return res.status(200).json({ message: "Book data updated", details: updatedRecord });
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
};