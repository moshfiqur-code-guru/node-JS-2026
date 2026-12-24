import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: [true, "First Name is required"],
        minlength: [2, "First Name must be at least 2 characters"]
    },
    lastname: {
        type: String,
        required: [true, "Last Name is required"],
        minlength: [2, "Last Name must be at least 2 characters"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true
    },
    phone: {
        type: String,
        default: ""
    },
    address: {
        type: String,
        default: ""
    },
    role: {
        type: String,
        enum: ["Admin", "Editor", "User"],
        default: "User"
    },
    status: {
        type: String,
        enum: ["Active", "Inactive"],
        default: "Active"
    },


}, { timestamps: true });

const User = mongoose.model("Users", userSchema);

export default User;

