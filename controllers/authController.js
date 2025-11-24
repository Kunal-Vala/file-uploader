const bcrypt = require("bcryptjs");
const passport = require("passport");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();


// ======================
// REGISTER USER
// ======================
exports.registerUser = async (req, res) => {
    try {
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
exports.loginUser = (req, res, next) => {
    passport.authenticate("local", {
        successRedirect: "/dashboard",
        failureRedirect: "/login",
    })(req, res, next);
};


// ======================
// LOGOUT USER
// ======================
exports.logoutUser = (req, res) => {
    req.logout(() => {
        res.redirect("/login");
    });
};

exports.dashboard = (req, res) => {
    res.render("dashboard", {
        title: "Dashboard",
        user: req.user || null
    });
};

exports.register = (req, res) => {
    res.render("register", {
        title: "Register",
        user: req.user || null,
        error: null
    });
};

exports.getLogin = (req,res) =>{
    res.render("login", {
        title: "Login",
        user: req.user || null,
        error: null
    });
}