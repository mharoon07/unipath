import dbConnect from '@/lib/db';
import User from '@/Models/UserSchema';
import { NextResponse } from 'next/server';

export async function GET(req) {
    console.log("Connecting to DB...");
    await dbConnect();
    console.log("Connected to DB ✅");

    const { searchParams } = new URL(req.url);
    const token = searchParams.get('token');
    console.log("Token received from query params:", token);

    if (!token) {
        console.log("❌ No token provided");
        return NextResponse.json({ success: false, message: 'No token provided' }, { status: 400 });
    }

    console.log("🔍 Finding user with token...");
    const user = await User.findOne({ emailVerificationToken: token });

    if (!user) {
        console.log("❌ Invalid token. No user found.");
        return NextResponse.json({ success: false, message: 'Invalid token' }, { status: 400 });
    }

    console.log("✅ User found:", user.email);

    if (user.tokenExpiry < Date.now()) {
        console.log("❌ Token expired at:", user.tokenExpiry);
        return NextResponse.json({ success: false, message: 'Token expired' }, { status: 400 });
    }

    console.log("🔐 Verifying user...");
    user.isVerified = true;
    user.verificationToken = undefined;
    user.tokenExpiry = undefined;
    await user.save();
    console.log("✅ User verified and saved.");

    return NextResponse.json({ success: true, message: 'Email verified successfully' });
}
