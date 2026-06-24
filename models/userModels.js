import mongoose from "mongoose";

const accountSchema = new mongoose.Schema({
    username: { type: String, required: true },  // name -> username
    emailAddress: { type: String, required: true }, // email -> emailAddress
    userPassword: { type: String, required: true } // password -> userPassword
});

const UserModel = mongoose.model('UserAccount', accountSchema); // model name changed

export default UserModel;