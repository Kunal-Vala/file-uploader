const express = require("express");
const router = express.Router();
const upload = require("../config/multerConfig");
const { ensureAuth } = require('../middleware/auth');
const fileController = require('../controllers/fileController')

router.get("/upload", ensureAuth, fileController.getUploadForm)

router.post("/upload", upload.single("myFile"), fileController.postUploadFile)

router.get('/',ensureAuth,fileController.getAllFiles)

router.get('/:id',ensureAuth,fileController.getFileById)

router.get('/download/:id',ensureAuth,fileController.downloadFile)

router.get('/delete/:id',ensureAuth,fileController.deleteFile)

module.exports = router;
