// Controllers/UserActivation.js   (or wherever this file is)
import bcrypt from 'bcrypt';
import User from '../../Models/auth/user.module.js';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import { CoffeeModel } from '../../Models/Services/service.api.module.js';

const UserActivation = {
    // GET all users
    getUsers: async (req, res) => {
        try {
            const users = await User.find().select('-password');
            res.status(200).json(users);
        } catch (error) {
            console.error('Get users error:', error);
            res.status(500).json({ error: error.message });
        }
    },

    // POST Register
    register: async (req, res) => {
        try {
            const { username, email, password } = req.body;

            if (!username || !email || !password) {
                return res.status(400).json({ message: "All fields are required" });
            }

            const existingUser = await User.findOne({ email });
            if (existingUser) {
                return res.status(400).json({ message: "User already exists" });
            }

            const salt = await bcrypt.genSalt(10);
            const hashPassword = await bcrypt.hash(password, salt);

            const newUser = new User({
                username,
                email,
                password: hashPassword,
            });

            await newUser.save();

            res.status(201).json({
                message: "User registered successfully",
                user: { ...newUser.toObject(), password: undefined }
            });
        } catch (error) {
            console.error('Register error:', error);
            res.status(500).json({ error: error.message });
        }
    },

    // POST Login
    login: async (req, res) => {
        try {
            const { email, password } = req.body;

            const user = await User.findOne({ email }).select('+password');
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(400).json({ message: "Invalid credentials" });
            }

            // Remove password before sending
            const userResponse = user.toObject();
            delete userResponse.password;

            res.status(200).json({
                message: "Login successful",
                user: userResponse
            });
        } catch (error) {
            console.error('Login error:', error);
            res.status(500).json({ error: error.message });
        }
    },
    updateUser: async (req, res) => {
        try {
            const { username, email, password } = req.body;
            const updateData = {};
            if (username) updateData.username = username;
            if (email) updateData.email = email;
            if (password) {
                const salt = await bcrypt.genSalt(10);
                updateData.password = await bcrypt.hash(password, salt);
            }
            const user = await User.findByIdAndUpdate(req.params.id, updateData, { new: true }).select('-password');
            if (!user) return res.status(404).json({ message: "User not found" });
            res.status(200).json({
                message: "User updated successfully",
                user
            });
        } catch (error) {
            console.error('Update user error:', error);
            res.status(500).json({ error: error.message });
        }
    },
    // Forgot Password, Reset Token, Reset Password functions remain the same
    // (They look mostly correct, only minor improvements below)

    forgotPassword: async (req, res) => { /* your existing code is okay */ },
    verifyResetToken: async (req, res) => { /* your existing code is okay */ },
    resetPassword: async (req, res) => { /* your existing code is okay */ },

    deleteUser: async (req, res) => {
        try {
            const user = await User.findByIdAndDelete(req.params.id);
            if (!user) return res.status(404).json({ message: "User not found" });
            res.status(200).json({ message: "User deleted successfully" });
        } catch (error) {
            console.error('Delete user error:', error);
            res.status(500).json({ error: error.message });
        }
    },
};

export default UserActivation;