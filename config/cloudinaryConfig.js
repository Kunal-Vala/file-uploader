const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const path = require("path");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    // Extract extension
    const ext = path.extname(file.originalname);
    const baseName = file.originalname.replace(ext, "");

    // Create unique suffix
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

    // Final filename
    const finalName = `${baseName}-${uniqueSuffix}${ext}`;

    return {
      folder: "mydrive_uploads",
      resource_type: "raw",
      public_id: finalName   // <-- THIS IS YOUR UNIQUE PUBLIC ID
    };
  }
});

module.exports = { cloudinary, storage };
