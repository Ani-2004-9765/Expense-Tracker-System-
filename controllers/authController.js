const User = require("../models/User");
const bcrypt = require("bcrypt");

const register = async (req, res) => {
    try {

        const { name, email, password } = req.body;

        const user = await User.findOne({ email });

        if (user) {
            return res.send("User already exists");
        }

        const hashPassword = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hashPassword
        });

        res.redirect("/login");

    } catch (error) {
        console.log(error);
        res.send("Error");
    }
};

const login = async (req, res) => {
    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.send("User not found");
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.send("Invalid Password");
        }

        req.session.userId = user._id;

        res.redirect("/dashboard");

    } catch (error) {
        console.log(error);
        res.send("Error");
    }
};

const logout = (req, res) => {

    req.session.destroy(() => {
        res.redirect("/login");
    });

};

module.exports = {
    register,
    login,
    logout
};