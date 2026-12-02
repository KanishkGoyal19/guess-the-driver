const errorHandling = (err, req, res, next) => {
    console.error(err.stack || err);

    if (res.headersSent) {
        return next(err);
    }

    return res.status(500).json({
        status: 500,
        message: "Internal Server Error"
    });
};

export default errorHandling;