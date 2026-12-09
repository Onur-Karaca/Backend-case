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

    if (error.type === "entity.too.large") {
        return res.status(413).json({
            error: { code: "PAYLOAD_TOO_LARGE", message: "Istek govdesi cok buyuk" }
        });
    }

    if (error.type === "charset.unsupported" || error.type === "encoding.unsupported") {
        return res.status(415).json({
            error: { code: "UNSUPPORTED_ENCODING", message: "Desteklenmeyen kodlama" }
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
