const express = require("express");
const router = express.Router();
const upload = require("../config/multerConfig");
const { ensureAuth } = require('../middleware/auth')

// POST /upload
router.post("/", upload.single("myFile"), (req, res) => {
    console.log(req.file);
    res.send("File uploaded successfully!");
});

router.get("/", ensureAuth, (req, res) => {
    res.render("uploadForm", { title: "Upload File", user: req.user || null });
});

module.exports = router;
