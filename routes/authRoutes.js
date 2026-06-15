const express = require("express");
const router = express.Router();

const {
    register,
    login,
    logout
} = require("../controllers/authController");

// Pages
router.get("/register", (req, res) => {
    res.render("register");
});

router.get("/login", (req, res) => {
    res.render("login");
});

// Form submission
router.post("/register", register);

router.post("/login", login);

router.get("/logout", logout);

module.exports = router;