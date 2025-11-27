const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const {ensureAuth} = require('../middleware/auth')



router.get('/', (req, res) => {
    if (req.isAuthenticated()) {
        return res.redirect("/dashboard");
    }
    res.redirect("/login");
});

// Render Register Page
router.get("/dashboard", ensureAuth, authController.dashboard)

router.get("/register", authController.register)

// Render Login Page
router.get("/login",authController.getLogin)

// Register
router.post("/register",authController.validateUser, authController.registerUser);

// Login
router.post("/login", authController.loginUser);

// Logout
router.get("/logout", authController.logoutUser);



module.exports = router;
