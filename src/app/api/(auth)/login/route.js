import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dbConnect from '@/lib/db.js';
import User from '@/Models/UserSchema.js';

const JWT_SECRET = process.env.JWT_SECRET || "yoursecretkey";

export async function POST(req) {
    try {
        console.log("🚀 Received login request");

        // Step 1: Connect to DB
        await dbConnect();
        console.log("✅ Database connected");

        // Step 2: Parse request body
        const body = await req.json();
        console.log("📦 Request body received:", body);

        const { email, password } = body;
        console.log(email, password);
        if (!email || !password) {
            console.warn("⚠️ Missing email or password");
            return NextResponse.json(
                { success: false, message: "All fields are required" },
                { status: 400 }
            );
        }

        // Step 3: Find user by email
        const user = await User.findOne({ email });

        if (!user) {
            console.warn("❌ User not found for:", email);
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }

        console.log("🔍 User found:", user.email);

        // Step 4: Check if email is verified
        if (!user.isVerified) {
            console.warn("❌ Email not verified for:", email);
            return NextResponse.json(
                { success: false, message: "Email not verified. Please verify your email before logging in." },
                { status: 403 }
            );
        }

        // Step 5: Compare passwords
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.warn("🔐 Password mismatch");
            return NextResponse.json(
                { success: false, message: "Invalid credentials" },
                { status: 401 }
            );
        }

        console.log("✅ Password matched");

        // Step 6: Create JWT token
        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                role: user.role,
            },
            JWT_SECRET,
            { expiresIn: "1d" }
        );

        console.log("🪙 Token generated");

        return NextResponse.json(
            {
                success: true,
                message: "Login successful",
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    phone: user.phone,
                    role: user.role,
                    profileImage: user.profileImage,
                },
            },
            { status: 200 }
        );
    } catch (err) {
        console.error("💥 Login error:", err);
        return NextResponse.json(
            { success: false, message: "Internal Server Error" },
            { status: 500 }
        );
    }
}
