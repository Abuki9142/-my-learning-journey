import express from 'express';
import { handleTextUpload } from '../../../middleware/upload.js';
import { queryAssistantValidation } from '../../shared/validation/rag-validation.js';
import {
    getMysqlController,
    postMysqlController,
} from '../Controller/mysql-controler.js';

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