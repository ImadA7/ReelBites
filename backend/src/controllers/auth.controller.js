const userModel = require("../models/user.model");
const FoodpartnerModel = require("../models/foodpartner.model");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

async function registerUser(req, res) {
    const { fullName, email, password } = req.body;

    const isuserexist = await userModel.findOne({ email });
    if (isuserexist) {
        return res.status(400).json({
            message: "User already exists"
        });
    }

    const hashpassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        fullName,
        email,
        password: hashpassword
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.cookie("token", token);
    res.status(201).json({
        message: "User generated succcesfully",
        user: {
            _id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    });
}

async function loginUser(req, res) {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({
            message: "Credential missing"
        });
    }

    const existUser = await userModel.findOne({ email });
    if (!existUser) {
        return res.status(401).json({
            message: "User doesnt exist"
        });
    }

    const isPassword = await bcrypt.compare(password, existUser.password);
    if (!isPassword) {
        return res.status(401).json({
            message: "Invalid credentials"
        });
    }

    const token = jwt.sign({ id: existUser._id }, process.env.JWT_SECRET);
    res.cookie("token", token);

    res.status(200).json({
        message: "User logged in successfully",
        user: {
            _id: existUser._id,
            email: existUser.email,
            fullName: existUser.fullName
        }
    });
}

function logoutUser(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "User logged out succesfully"
    });
}

async function registerfoodpartner(req, res) {
    const { name, email, password } = req.body;

    const isAccountExist = await FoodpartnerModel.findOne({ email });
    if (isAccountExist) {
        return res.status(400).json({
            message: "Food Partner Already exists"
        });
    }

    const hashpassword = await bcrypt.hash(password, 10);

    const foodPartner = await FoodpartnerModel.create({
        name,
        email,
        password: hashpassword
    });

    const token = jwt.sign({ id: foodPartner._id }, process.env.JWT_SECRET);

    res.cookie("token", token);
    res.status(201).json({
        message: "Food Partner registered successfully",
        foodPartner: {
            _id: foodPartner._id,
            email: foodPartner.email,
            name: foodPartner.name
        }
    });
}

async function loginFoodPartner(req, res) {
    const { email, password } = req.body;

    const existPartner = await FoodpartnerModel.findOne({ email });
    if (!existPartner) {
        return res.status(401).json({
            message: "Food Partner doesn't exist"
        });
    }

    const isPassword = await bcrypt.compare(password, existPartner.password);
    if (!isPassword) {
        return res.status(401).json({
            message: "Invalid credentials"
        });
    }

    const token = jwt.sign({ id: existPartner._id }, process.env.JWT_SECRET);
    res.cookie("token", token);

    res.status(200).json({
        message: "Food Partner logged in successfully",
        foodPartner: {
            _id: existPartner._id,
            email: existPartner.email,
            name: existPartner.name
        }
    });
}

function logoutFoodPartner(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "Food Partner logged out succesfully"
    });
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerfoodpartner,
    loginFoodPartner,
    logoutFoodPartner
};
