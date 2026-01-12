import multer from 'multer';

//create disk storage configuration
const storage = multer.diskStorage({
    filename: function(req, file, callback){
        callback(null, file.originalname); //use original file name
    }
})

//create multer instance with storage configuration
const upload = multer({storage});

export default upload;