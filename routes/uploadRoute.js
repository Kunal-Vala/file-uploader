const express = require("express");
const router = express.Router();
const upload = require("../config/multerConfig");
const { ensureAuth } = require('../middleware/auth');
const fileController = require('../controllers/fileController')

router.get("/", ensureAuth, fileController.getUploadForm)

router.post("/", upload.single("myFile"), fileController.postUploadFile)

router.get('/files',ensureAuth,fileController.getAllFiles)

router.get('/files/:id',ensureAuth,fileController.getFileById)


module.exports = router;
