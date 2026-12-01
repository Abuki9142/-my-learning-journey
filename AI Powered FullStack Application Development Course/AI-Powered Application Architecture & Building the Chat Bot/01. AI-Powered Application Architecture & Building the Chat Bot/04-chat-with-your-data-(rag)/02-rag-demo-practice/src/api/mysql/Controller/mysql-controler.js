import { StatusCodes } from 'http-status-codes';
//
import {
    ingestMysqlService,
    queryMysqlService,
} from '../service/mysql.service.js';
//
export const postMysqlController = async (req, res, next) => {
    try {
        const text = getUploadText(req);

        //console.log(text);
        const result = await ingestMysqlService(text);

        res.status(StatusCodes.CREATED).json({
            succsss: true,
            message: 'Documents chunked, embeddedd, and stored in Mysql ',
            data: result,
        });
    } catch (error) {
        next(error);
    }

};
//
export const getMysqlController = async (req, res, next) => {
    try {
        const { question } = req.query;
        const result = await queryMysqlService(question);

        res.status(StatusCodes.OK).json({
            succsss: true,
            message: 'Query answered successfuly.',
            data: result,
        });
    } catch (error) {
        next(error);
    }
};
//