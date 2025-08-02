

import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/Models/UserSchema";
import { v2 as cloudinary } from "cloudinary";

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// PUT /api/(user)/updateUser/:id
export async function PUT(req, { params }) {
    await dbConnect();

    try {
        const body = await req.json();
        const userId = await params.id;

        if (!userId) {
            return NextResponse.json(
                { success: false, message: "User ID is required" },
                { status: 400 }
            );
        }

        // Handle profile image upload to Cloudinary if provided
        let updatedBody = { ...body };
        if (body.profileImage && body.profileImage.startsWith("data:image")) {
            try {
                // Upload image to Cloudinary
                const uploadResult = await cloudinary.uploader.upload(body.profileImage, {
                    folder: "user_profiles", // Optional: organize images in a folder
                    transformation: [
                        { width: 200, height: 200, crop: "fill" }, // Resize image
                        { quality: "auto" },
                        { fetch_format: "auto" },
                    ],
                });

                // Add the secure URL to the update body
                updatedBody.profileImage = uploadResult.secure_url;
            } catch (cloudinaryError) {
                console.error("Cloudinary Upload Error:", cloudinaryError);
                return NextResponse.json(
                    { success: false, message: "Failed to upload image", error: cloudinaryError.message },
                    { status: 500 }
                );
            }
        }

        // Update user in the database
        const updatedUser = await User.findByIdAndUpdate(userId, updatedBody, {
            new: true,
            runValidators: true,
            select: "-__v", // Exclude version field from response
        });

        if (!updatedUser) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({ success: true, user: updatedUser }, { status: 200 });
    } catch (error) {
        console.error("Update Error:", error);
        return NextResponse.json(
            { success: false, message: "Server error", error: error.message },
            { status: 500 }
        );
    }
}