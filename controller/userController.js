const userModel = require('../model/usermodel');
const bcrypt = require('bcrypt');
const saltround = 10;

const loadregister = (req, res) => {
    res.render('user/register', { message: '' });
};


const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.render('user/register', { message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, saltround);
        const newUser = new userModel({ name, email, password: hashedPassword });

        await newUser.save();

        req.session.user = newUser.name;

        res.redirect('/user/login');
    } catch (error) {
        console.error("Registration Error:", error);
        res.status(500).send("Internal Server Error");
    }
};


const loadLogin = (req, res) => {
    if (req.session.user) return res.redirect('/user/home');
    res.render('user/login', { message: null });
};


const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.render('user/login', { message: 'User does not exist' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.render('user/login', { message: 'Incorrect password' });
        }

        
        req.session.user = user.name;

        res.redirect('/user/home');
    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).send("Internal Server Error");
    }
};

const loadHome = (req, res) => {
    if (!req.session.user) {
        return res.redirect('/user/login');
    }
    res.render('user/home', { user: req.session.user });
};



const logoutUser = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error("Logout Error:", err);
            return res.status(500).send("Could not log out.");
        }
        res.redirect('/user/login');
    });
};


module.exports = {
    registerUser,
    loadregister,
    loadLogin,
    loginUser,
    loadHome,
    logoutUser
};
