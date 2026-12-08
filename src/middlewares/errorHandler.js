const errorHandler = (error, req, res, next) => {

    if (res.headersSent){
        return next(error);
    }

    if (error.type === "entity.parse.failed") {

        return res.status(400).json({
            error:{
                code: "INVALID_JSON",
                message: "Gecersiz JSON verisi"
            }
        });
    }

    console.error(error);

    return res.status(500).json({
        error:{
            code: "INTERNAL_SERVER_ERROR",
            message: "Beklenmeyen sunucu hatasi"
        }
    });
};

export default errorHandler;
