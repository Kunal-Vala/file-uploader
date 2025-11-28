# File Uploader

A full-stack web application for uploading, organizing, and managing files and folders in the cloud.  
Built with Node.js, Express, EJS, Prisma, PostgreSQL, Passport.js, and Cloudinary.

---

## 🚀 Live Demo

[https://file-uploader-451f.onrender.com/dashboard](https://file-uploader-451f.onrender.com/dashboard)

---

## ✨ Features

- User authentication (register, login, logout)
- Upload any file type to Cloudinary
- Organize files into folders
- View, download, and delete your files
- Rename and delete folders
- Secure: Only you can access your files and folders

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express, Passport.js
- **Frontend:** EJS, Tailwind CSS (optional)
- **Database:** PostgreSQL (via Prisma ORM)
- **Cloud Storage:** Cloudinary
- **Session Store:** Prisma Session Store

---

## 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Kunal-Vala/file-uploader.git
   cd file-uploader
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**

   Create a `.env` file in the root directory and add:
   ```
   DATABASE_URL=your_postgres_connection_string
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   SESSION_SECRET=your_session_secret
   ```

4. **Run database migrations:**
   ```bash
   npx prisma migrate deploy
   ```

5. **Start the app:**
   ```bash
   npm run dev
   ```

6. **Visit:**  
   [http://localhost:3000](http://localhost:3000)

---

## 📝 Usage

- Register a new account or log in.
- Upload files from your dashboard or inside folders.
- Create folders to organize your files.
- View, download, or delete your files.
- Rename or delete folders as needed.

---

## 📂 Project Structure

```
/controllers      # Route controllers
/routes           # Express route definitions
/views            # EJS templates
/config           # Configuration files (Cloudinary, Multer, Passport)
/prisma           # Prisma schema and migrations
/public           # Static assets (if any)
```

---

## 🛡️ Security

- All file and folder actions are protected and scoped to the logged-in user.
- Passwords are hashed using bcrypt.
- Sessions are securely stored in the database.

---

## 📄 License

This project is licensed under the ISC License.

---

## 🙏 Acknowledgements

- [Express](https://expressjs.com/)
- [Prisma](https://www.prisma.io/)
- [Cloudinary](https://cloudinary.com/)
- [Passport.js](http://www.passportjs.org/)
- [Render](https://render.com/) for deployment

---

## 🌐 Deployment

Deployed on [Render](https://render.com/):  
[https://file-uploader-451f.onrender.com/dashboard](https://file-uploader-451f.onrender.com/dashboard)

---

Feel free to fork, contribute, or open issues!