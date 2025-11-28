const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const path = require('path');
const { cloudinary } = require("../config/cloudinaryConfig");

async function postUploadFile(req, res) {
  const file = req.file
  // console.log("Cloudinary File Object:", file);
  console.log("Cloudinary File Object FULL:", JSON.stringify(file, null, 2));


  await prisma.file.create({
    data: {
      filename: file.originalname,
      url: file.path,
      publicId: file.filename,
      mimetype: file.mimetype,
      size: file.size,
      userId: req.user.id
    }
  })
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

  res.redirect(file.url);
}

async function downloadFile(req, res) {
  const user = req.user;
  const fileId = Number(req.params.id);

  const file = await prisma.file.findFirst({
    where: { id: fileId, userId: user.id }
  });

  if (!file) return res.status(404).send("File not found");

  const originalName = file.filename; // example: "MyZip.zip"
  const url = file.url;

  // Split URL into parts
  const parts = url.split("/");

  // Find version index (starts with "v")
  const versionIndex = parts.findIndex((p) => p.startsWith("v"));

  // Insert forced attachment BEFORE version number
  parts.splice(
    versionIndex,
    0,
    `fl_attachment:${encodeURIComponent(originalName)}`
  );

  const fixedUrl = parts.join("/");

  console.log("DOWNLOAD URL ->", fixedUrl);

  res.redirect(fixedUrl);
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
    let resourceType = "image";

    if (file.mimetype.startsWith("video")) {
      resourceType = "video";
    } else if (!file.mimetype.startsWith("image")) {
      resourceType = "raw";
    }

    await cloudinary.uploader.destroy(file.publicId, {
      resource_type: resourceType
    })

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