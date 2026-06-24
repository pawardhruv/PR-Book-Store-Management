// Note: express-validator import dost ne kiya tha par use nahi kiya, toh humne hata diya taaki code clean lage

export const checkUser = (req, res, next) => {
    const { username, emailAddress, userPassword } = req.body;

    // Check agar koi field khali hai
    if (!username || !emailAddress || !userPassword) {
        return res.status(400).json({
            error: true,
            message: "Please fill all the required user details"
        });
    }
    
    // Password length validation
    if (userPassword.length < 8) {
        return res.status(400).json({
            error: true,
            message: "Password should be of minimum 8 characters"
        });
    }
    
    next();
};

export const checkBookData = (req, res, next) => {
    const { bookTitle, authorName, bookPrice, genre } = req.body;

    // Check agar koi field khali hai
    if (!bookTitle || !authorName || !bookPrice || !genre) {
        return res.status(400).json({
            error: true,
            message: "All book details are mandatory"
        });
    }

    // Price validation
    if (bookPrice <= 0) {
        return res.status(400).json({
            error: true,
            message: "Book price cannot be negative or zero"
        });
    }
    
    next();
};