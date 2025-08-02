import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            minlength: [3, "Name must be at least 3 characters"],
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            match: [/\S+@\S+\.\S+/, "Invalid email"],
        },
        phone: {
            type: String,
            required: [true, "Phone number is required"],
            unique: true,
            match: [/^[0-9]{10,15}$/, "Invalid phone number"],
        },
        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: [6, "Password must be at least 6 characters"],
        },
        profileImage: {
            type: String,
        },
        isVerified: {
            type: Boolean,
            default: false,
        },
        emailVerificationToken: {
            type: String,
        },
        emailVerificationExpires: {
            type: Date,
        },
        role: {
            type: String,
            default: "user",
        },

        address: {
            type: String,
            maxlength: [200, "Address is too long"],
        },
        country: {
            type: String,
        },
        postalCode: {
            type: String,
            match: [/^[0-9A-Za-z\s\-]{4,10}$/, "Invalid postal code"],
        },
        gender: {
            type: String,
            enum: ["male", "female", "other", "prefer_not_to_say"],
            default: "prefer_not_to_say",
        },
        preferredLanguage: {
            type: String,
            default: "en",
        },
        dateOfBirth: {
            type: Date,
        },
        bio: {
            type: String,
            maxlength: [300, "Bio cannot exceed 300 characters"],
        },
        occupation: {
            type: String,
        },
        recentEducation: {
            type: String,
            maxlength: [200, "Education info too long"],
        },
        socialLinks: {
            
            twitter: { type: String },
            linkedin: { type: String },
            github: { type: String },
            website: { type: String },
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.models.User || mongoose.model("User", userSchema);
