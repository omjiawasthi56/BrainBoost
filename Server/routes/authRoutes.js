const express = require("express");
const router = express.Router();

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const verifyToken = require("../middleware/authMiddleWare");

// ===============================
// LOGIN
// ===============================


console.log("🔥 AUTH ROUTES FILE LOADED");
router.post("/Login", async (req, res) => {

    
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const Data = await User.findOne({
            email: email.toLowerCase()
        });

        if (!Data) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            Data.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid Password"
            });
        }

        const token = jwt.sign(
            {
                id: Data._id,
                name: Data.name,
                email: Data.email,
                image: Data.image
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        return res.json({
            success: true,
            message: "User login successfully",
            islogin: true,
            token
        });

    } catch (err) {
        console.error("Login Error:", err);

        return res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
});


// ===============================
// SIGNUP
// ===============================
router.post("/Signup", async (req, res) => {
    try {
        const {
            image,
            name,
            email,
            password,
            conPass
        } = req.body;

        if (
            !name ||
            !email ||
            !password ||
            !conPass
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (password !== conPass) {
            return res.status(400).json({
                success: false,
                message: "Passwords do not match"
            });
        }

        const isUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (isUser) {
            return res.status(409).json({
                success: false,
                message: "User Already Exists",
                isExist: true
            });
        }

        const hashedPass = await bcrypt.hash(
            password,
            10
        );

        await User.create({
            image,
            name,
            email: email.toLowerCase(),
            password: hashedPass
        });

        return res.status(201).json({
            success: true,
            message: "User Registered Successfully",
            key: true
        });

    } catch (err) {
        console.error("Signup Error:", err);

        return res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
});


// ===============================
// GET CURRENT USER
// /me
// ===============================
router.get("/me", verifyToken, async (req, res) => {
    try {

        const user = await User.findById(req.user.id)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.json(user);

    } catch (err) {
        console.error("Get User Error:", err);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
});


// ===============================
// UPDATE PROFILE
// ===============================
router.put(
    "/update-profile",
    verifyToken,
    async (req, res) => {

        try {

            const {
                image,
                name,
                email,
                Bio
            } = req.body;

            const updatedUser =
                await User.findByIdAndUpdate(
                    req.user.id,
                    {
                        image,
                        name,
                        email: email?.toLowerCase(),
                        Bio
                    },
                    {
                        new: true
                    }
                ).select("-password");

            if (!updatedUser) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }

            res.json(updatedUser);

        } catch (err) {

            console.error(
                "Update Profile Error:",
                err
            );

            res.status(500).json({
                success: false,
                message: "Server Error"
            });
        }
    }
);


module.exports = router;