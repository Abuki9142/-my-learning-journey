import { query } from 'express-validator';
import { validationErrorHandler } from '../../../middleware/validation-handler.js';
import { validationErrorHandler } from './../../../middleware/validation-handler';


export const queryAssistantValidation = [
    query('question')
        .trim() //remove surrounding whitespace first
        .notEmpty()
        .withMessage('Query parameter "question" is required '),
    validationErrorHandler, // turns any faliure above into a 400 response
];