const bcrypt = require("bcryptjs");
const passport = require("passport");
const { PrismaClient } = require("@prisma/client");
const { body, validationResult } = require("express-validator");

const prisma = new PrismaClient();


// ======================
// REGISTER USER
// ======================
async function registerUser(req, res) {
    try {

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("register", {
                title: "Register",
                user: null,
                error: errors.array(), // pass array of errors to view
            });
        }

        const { name, email, password } = req.body;

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return res.status(400).render("register", {
                title: "Register",
                user: null,
                error: "User already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
            },
        });

        res.redirect("/login");
    } catch (err) {
        console.error(err);
        res.status(500).render("register", {
            title: "Register",
            user: null,
            error: "Something went wrong"
        });
    }
};


// ======================
// LOGIN USER
// ======================
function loginUser(req, res, next) {
    passport.authenticate("local", {
        successRedirect: "/dashboard",
        failureRedirect: "/login",
    })(req, res, next);
};


// ======================
// LOGOUT USER
// ======================
function logoutUser(req, res) {
    req.logout(() => {
        res.redirect("/login");
    });
};

function dashboard(req, res) {
    res.render("dashboard", {
        title: "Dashboard",
        user: req.user || null
    });
};

function register(req, res) {
    res.render("register", {
        title: "Register",
        user: req.user || null,
        error: null
    });
};

function getLogin(req, res) {
    res.render("login", {
        title: "Login",
        user: req.user || null,
        error: null
    });
}



const alphaErr = "must only contain letters.";
const lengthErr = "must not be empty.";
const lengthMinErr = min => `must be at least ${min} characters long.`;
const pwdMatchErr = "passwords do not match.";

const validateUser = [
    // First Name
    body('name')
        .trim()
        .notEmpty().withMessage(`name ${lengthErr}`)
        .isAlpha().withMessage(`name ${alphaErr}`)
        .isLength({ min: 2 }).withMessage(lengthMinErr(2)),

    body('email')
        .trim()
        .notEmpty().withMessage(`Email ${lengthErr}`)
        .isEmail().withMessage('Enter Valid Email Address'),

    // Password
    body('password')
        .trim()
        .notEmpty().withMessage(`Password ${lengthErr}`)
        .isLength({ min: 8 }).withMessage(lengthMinErr(8))
        .matches(/[A-Z]/).withMessage('Password must contain at least one uppercase letter.')
        .matches(/[a-z]/).withMessage('Password must contain at least one lowercase letter.')
        .matches(/[0-9]/).withMessage('Password must contain at least one number.')
        .matches(/[@$!%*?&]/).withMessage('Password must contain at least one special character (@$!%*?&).'),

    // Confirm Password
    body('confirm_password')
        .trim()
        .notEmpty().withMessage(`Confirm password ${lengthErr}`)
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error(pwdMatchErr);
            }
            return true;
        }),
];

module.exports = {
    validateUser,
    getLogin,
    register,
    dashboard,
    logoutUser,
    loginUser,
    registerUser,

}