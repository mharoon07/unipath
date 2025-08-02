import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db.js';
import User from '@/Models/UserSchema.js';
import * as yup from 'yup';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { sendVerificationEmail } from "@/lib/sendEmail.js"

const registerSchema = yup.object().shape({
    name: yup.string().required().min(3),
    email: yup.string().required().email(),
    phone: yup.string().required().matches(/^[0-9]{10,15}$/),
    password: yup.string().required().min(6),


});

export async function POST(req) {
    try {
        console.log("⏳ Connecting to DB...");
        await dbConnect();
        console.log("✅ DB connected.");

        const body = await req.json();
        console.log("📥 Received body:", body);

        await registerSchema.validate(body, { abortEarly: false });
        console.log("✅ Body validation passed.");

        const { name, email, phone, password, profileImage } = body;

        console.log("🔍 Checking if user already exists...");
        const existingUser = await User.findOne({
            $or: [{ email }, { phone }],
        });

        if (existingUser) {
            console.log("⚠️ User already exists with email/phone.");
            return NextResponse.json(
                { success: false, message: 'User already exists' },
                { status: 409 }
            );
        }

        console.log("🔐 Hashing password...");
        const hashedPassword = await bcrypt.hash(password, 10);
        console.log("✅ Password hashed.");
        const verificationToken = uuidv4();
        const tokenExpiry = Date.now() + 1000 * 60 * 60 * 24;
        console.log("🛠️ Creating user...");
        const user = await User.create({
            name,
            email,
            phone,
            password: hashedPassword,
            emailVerificationToken: verificationToken,
            emailVerificationExpires: tokenExpiry,
        });

        console.log("✅ User created:", user._id);
        await sendVerificationEmail(email, verificationToken);
        console.log("✅TOken Sent");

        return NextResponse.json(
            {
                success: true,
                message: 'User registered successfully',
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    phone: user.phone,
                    profileImage: user.profileImage,
                },
            },
            { status: 201 }
        );
    } catch (err) {
        if (err.name === 'ValidationError') {
            console.error("❌ Validation error:", err.errors);
            return NextResponse.json(
                { success: false, errors: err.errors },
                { status: 400 }
            );
        }

        console.error("❌ Server error:", err);
        return NextResponse.json(
            { success: false, message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
