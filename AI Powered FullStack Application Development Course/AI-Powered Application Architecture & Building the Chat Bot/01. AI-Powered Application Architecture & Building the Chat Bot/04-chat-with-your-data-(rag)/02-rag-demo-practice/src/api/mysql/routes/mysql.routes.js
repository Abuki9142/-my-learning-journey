import express from 'express';
import { handleTextUpload } from '../../../middleware/upload.js';
import { queryAssistantValidation } from '../../shared/validation/rag.validation.js';
import {
    getMysqlController,
    postMysqlController,
} from '../mysql.controller.js';

const router = express.Router();

/**
* @route POST /api/mysql
* @desc Upload a  .txt file, chunk, embed ,and store in  Mysql
*/

router.post('/', handleTextUpload, postMysqlController);

/**
* @route GET /api/mysql
*  @desc Query the Mysql RAG assistant
*/

router.get('/', queryAssistantValidation, getMysqlController);

export default router;












// import { StatusCodes } from 'http-status-codes';
// import { getUploadedText } from '../../../utils/ingest-text.js'
import { postMysqlController } from './mysql.routes';

// export const postMysqlController = async (req, res, next) => {
//     try {
//         const text = getUploadedText(req);
//         console.log(text);

//         res.status(StatusCodes.CREATED).json({
//             success: true,
//             message: 'Documents chunked, embeded, and stored in mysql',
//         })
//     } catch (error) {
//         next(error);
//     }
// };
