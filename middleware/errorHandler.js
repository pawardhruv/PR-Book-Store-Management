const handleError = (error, req, res, next) => {
    return res.status(500).json({
        error: true,
        message: error.message || "Internal Server Error"
    });
};

export default handleError;