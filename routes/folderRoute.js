const express = require('express')
const router = express.Router()
const { ensureAuth } = require('../middleware/auth')
const upload = require('../config/multerConfig')
const folderController = require('../controllers/folderController')

router.get('/', ensureAuth, folderController.getAllFolders)

router.get('/new', ensureAuth, folderController.newFolderForm)

router.post('/', ensureAuth, folderController.createFolder)

router.get('/:id', ensureAuth, folderController.getFolder)

router.post('/:id/upload', ensureAuth, upload.single('myFile'), folderController.uploadFileToFolder)

router.post("/:id/edit", ensureAuth, folderController.editFolder);

router.post("/:id/delete", ensureAuth, folderController.deleteFolder);

module.exports = router;