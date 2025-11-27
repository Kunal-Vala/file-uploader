const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const path = require('path');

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

async function getAllFiles(req, res) {
  const user = req.user;
  const files = await prisma.file.findMany({
    where: { userId: user.id },
    orderBy: { uploadedAt: 'desc' }
  });

  res.render('files', {
    title: "Your Uploaded Files",
    user,
    files
  });
}


async function getFileById(req, res) {
  const user = req.user;
  const fileId = parseInt(req.params.id, 10);

  // Find the file belonging to the current user
  const file = await prisma.file.findFirst({
    where: {
      id: fileId,
      userId: user.id
    }
  });

  if (!file) {
    return res.status(404).send('File not found or not accessible');
  }

  // If file.filepath is a relative path (recommended)
  const absolutePath = path.resolve(__dirname, '../', file.filepath);

  // Optionally, check if file exists before sending
  const fs = require('fs');
  fs.access(absolutePath, fs.constants.F_OK, (err) => {
    if (err) {
      return res.status(404).send('File not found on server');
    }
    res.sendFile(absolutePath);
  });
}

async function downloadFile(req, res) {
  const user = req.user;
  const fileId = parseInt(req.params.id, 10);

  // Find the file belonging to the current user
  const file = await prisma.file.findFirst({
    where: {
      id: fileId,
      userId: user.id
    }
  });

  if (!file) {
    return res.status(404).send('File not found or not accessible');
  }

  // If file.filepath is a relative path (recommended)
  const absolutePath = path.resolve(__dirname, '../', file.filepath);

  // Optionally, check if file exists before sending
  const fs = require('fs');
  fs.access(absolutePath, fs.constants.F_OK, (err) => {
    if (err) {
      return res.status(404).send('File not found on server');
    }
    res.download(absolutePath);
  });
}

async function deleteFile(req, res) {
  const user = req.user;
  const fileId = Number(req.params.id);

  // Check if the file belongs to the current user
  const file = await prisma.file.findFirst({
    where: {
      id: fileId,
      userId: user.id
    }
  });

  if (!file) {
    return res.status(404).send('File not found or not accessible');
  }

  try {
    // Optionally delete the file from disk
    const fs = require('fs');
    const absolutePath = path.resolve(__dirname, '../', file.filepath);
    fs.unlink(absolutePath, (err) => {
      if (err) {
        console.warn('File not found on disk, skipping delete:', err.message);
      }
    });

    await prisma.file.delete({
      where: { id: fileId }
    });

    // Redirect to the files list (adjust path if needed) 
    const previousPath = req.get("Referer");
    res.redirect(previousPath);
  } catch (error) {
    console.error('Error deleting file:', error);
    res.status(500).send('An error occurred while deleting the file.');
  }
}

module.exports = {
  postUploadFile,
  getUploadForm,
  getAllFiles,
  getFileById,
  downloadFile,
  deleteFile
}