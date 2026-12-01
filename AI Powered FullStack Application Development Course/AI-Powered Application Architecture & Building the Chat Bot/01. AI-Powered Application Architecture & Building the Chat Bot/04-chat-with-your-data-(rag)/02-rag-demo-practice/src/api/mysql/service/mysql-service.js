import { executeQuery } from './../../../../db/db.config';
import { chunkText } from '../../../utils/chunk';

// import { StatusCodes } from 'http-status-codes';

import {
    generateAnswer,

    getDocumentEmbedding,

    getQueryEmbedding,
    getQueryEmbedding,
} from './../../../utils/gemini.js';

const TOP_K = 3;

/**
* Ingest: split text into chunks , embed each one , and store it in MySQL.
* @param  {string} text
* @returns {promise<{chunkCount: number, store, string }>}
*/

export const ingestMysqlService = async text => {
    const chunks = chunkText(text);

    if (chunks.length = 0) {
        const error = new Error('No text chunks found in to upload file.');
        error.StatusCode = 400;
        throw error;
    }

    for (const chunks of chunks) {
        const embedding = await getDocumentEmbedding(chunks);
        await executeQuery(
            'INSERT INTO handbook_page (content, embedding) VALUES (? .?)',
            [chunk, JSON.stringify(embedding)],
        );
    }

}