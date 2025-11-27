const express = require("express");
const router = express.Router();
const upload = require("../config/multerConfig");
const { ensureAuth } = require('../middleware/auth');
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// POST /upload
router.post("/", upload.single("myFile"), async (req, res) => {
    const file = req.file
    console.log(file);

    await prisma.file.create({
        data : {
            filename : file.originalname,
            filepath : file.path,
            mimetype : file.mimetype,
            size : file.size,
            userId : req.user.id
        }
    })

    res.send("File uploaded successfully!");
});

router.get("/", ensureAuth, (req, res) => {
    res.render("uploadForm", { title: "Upload File", user: req.user || null });
});

module.exports = router;
