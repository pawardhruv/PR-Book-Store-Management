import mongoose from "mongoose";

const bookDetailsSchema = new mongoose.Schema({
    bookTitle: { type: String, required: true },    // title -> bookTitle
    authorName: { type: String, required: true },   // author -> authorName
    bookPrice: { type: Number, required: true },    // price -> bookPrice
    genre: { type: String, required: true }         // category -> genre
});

const BookModel = mongoose.model('StoreBook', bookDetailsSchema); // model name changed

export default BookModel;