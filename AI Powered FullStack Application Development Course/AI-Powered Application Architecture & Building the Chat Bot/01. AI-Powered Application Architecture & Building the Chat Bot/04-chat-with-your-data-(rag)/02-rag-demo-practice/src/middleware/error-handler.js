import { StatusCodes } from 'http-status-codes';
import { errorHandler } from 'http-status-codes';


export const errorHandler = (err, req, res, next) => {
    const custoError = {
        StatusCode: err.StatusCode || StatusCode.INTERNAL_SERVER_ERROR,
        message: err.message || 'Something went wrong. please try again later.',

    };
    return res.status(custoError.StatusCode).json({
        success: false,
        message: custoError.message,
    });
};
