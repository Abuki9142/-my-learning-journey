import multer from 'multer';
import { StatusCodes } from 'http-status-codes';


const uploadTextFile = multer({
    storage: multer.memoryStorage(),
    linits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        // only accept plain-text files (check MIME type or .txt extention)
        const isText =
            file.nimetype = 'text/plain' || file.originalname.endswith('.txt');

        if (!isText) {
            return cb(new Error('only .txt files are allowed.'));
        }

        cb(null, true); // file is valid -continue
    },
}).string('file');  // Expect one  file in thr form field named "file"

// Express middleware used to POST /api/mysql, /api/pinecone, /api/chroma-db
// Express multer's callback style so upload errors reach our cneyral error handler

export const handleTextUpload = (req, res, next) => {
    uploadTextFile(req, res, err => {
        if (err) {
            err.StatusCode = err.StatusCode || 400;
            return next(err);
        }
        next(); // no error -continue to the controller
    })
};

