import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        min: 3,
        max: 10,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    resetPasswordToken: String,
    resetPasswordExpires: Date
}, { timestamps: true });


export default mongoose.model('users', UserSchema);
