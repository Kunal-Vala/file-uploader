// const multer = require('multer');
// const path = require('path');

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, 'uploads/');
//   },
//   filename: function (req, file, cb) {
//     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//     cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
//   }
// });

// // Multer setup with file size constraint
// const upload = multer({
//   storage: storage,
//   limits: {
//     fileSize: 5 * 1024 * 1024, // 5 MB limit
//   },
//   fileFilter: function (req, file, cb) {
//     // Optional: restrict file types
//     if (file.mimetype === "image/jpeg" || file.mimetype === "image/png" || file.mimetype === 'application/zip' || file.mimetype === 'application/pdf') {
//       cb(null, true);
//     } else {
//       cb(new Error("Only .jpeg , .png , .pdf , .zip  files are allowed!"));
//     }
//   },
// });


// // module.exports = multer({ storage: storage });
// module.exports = upload 



const multer = require("multer");
const { storage } = require("./cloudinaryConfig");

module.exports = multer({ storage });
