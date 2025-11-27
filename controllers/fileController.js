const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function postUploadFile(req, res) {
    const file = req.file
    console.log(file);

    await prisma.file.create({
        data: {
            filename: file.originalname,
            filepath: file.path,
            mimetype: file.mimetype,
            size: file.size,
            userId: req.user.id
        }
    })

    res.send(`
    <html>
      <head>
        <meta http-equiv="refresh" content="5;url=/dashboard" />
      </head>
      <body>
        <h2>File uploaded successfully!</h2>
        <p>You will be redirected to the dashboard in 5 seconds.</p>
      </body>
    </html>
`);
}

function getUploadForm(req, res) {
    res.render("uploadForm", { title: "Upload File", user: req.user || null });

}

module.exports = {
    postUploadFile,
    getUploadForm
}