import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/Models/UserSchema";
export async function GET(req, { params }) {
    await dbConnect();
    const { id } = await params;
    try {
        const user = await User.findById(id).select("-password");
        if (!user) {
            return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });
        }
        return NextResponse.json({ success: true, user });
    } catch (error) {
        return NextResponse.json({ success: false, message: "Something went wrong" }, { status: 500 });
    }
}
