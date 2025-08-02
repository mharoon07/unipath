// lib/sendEmail.js
import nodemailer from 'nodemailer';

export async function sendVerificationEmail(to, token) {
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER, 
            pass: process.env.EMAIL_PASS, 
        },
    });
    const verificationUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/Verify-email?token=${token}`;

    await transporter.sendMail({
        from: `"Support" <${process.env.EMAIL_USER}>`,
        to,
        subject: 'Verify your email address',
        html: `<p>Click the link below to verify your email:</p><a href="${verificationUrl}">${verificationUrl}</a>`,
    });
}
