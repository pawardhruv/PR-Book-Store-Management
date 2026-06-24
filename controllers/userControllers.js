import UserModel from "../models/userModels.js";

// Register function
export const signupUser = async (req, res) => {
    try {
        const { username, emailAddress, userPassword } = req.body;

        // Check if user already exists
        const userCheck = await UserModel.findOne({ emailAddress });
        if (userCheck) {
            return res.status(409).json({ message: "This email is already registered" }); // Status 404 se 409 (Conflict) kiya jo standard hai
        }
        
        // Create new user
        const newUser = await UserModel.create({
            username,
            emailAddress,
            userPassword
        });

        return res.status(201).json({ message: "Account created successfully", profile: newUser });
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
};

// Login Function 
export const signinUser = async (req, res) => {
    try {
        const { emailAddress, userPassword } = req.body;

        // Double check for fields
        if (!emailAddress || !userPassword) {
            return res.status(400).json({ message: "Credentials missing" });
        }

        const activeUser = await UserModel.findOne({ emailAddress });
        if (!activeUser) {
            return res.status(404).json({ message: "Account not found" });
        }

        // Password matching
        if (activeUser.userPassword !== userPassword) {
            return res.status(401).json({ message: "Incorrect password" }); // Status 404 se 401 (Unauthorized) kiya
        }

        return res.status(200).json({ message: "Access granted", profile: activeUser });
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
};