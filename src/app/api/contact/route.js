import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const { name, email, subject, message } = await req.json();

        if (!name || !email || !subject || !message) {
            return NextResponse.json(
                { success: false, message: "All fields are required." },
                { status: 400 }
            );
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        // Email to yourself
        await transporter.sendMail({
            from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
            replyTo: email,
            to: process.env.EMAIL_USER,
            subject: `📩 ${subject}`,
            html: `
        <div style="font-family:Arial,sans-serif;padding:20px">
          <h2>New Portfolio Contact</h2>

          <p><strong>Name:</strong> ${name}</p>

          <p><strong>Email:</strong> ${email}</p>

          <p><strong>Subject:</strong> ${subject}</p>

          <hr>

          <p>${message}</p>
        </div>
      `,
        });

        // Auto reply
        await transporter.sendMail({
            from: `"Najmun Nahar Anjum" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Thank you for contacting me",
            html: `
        <div style="font-family:Arial,sans-serif;padding:20px">

          <h2>Hello ${name}, 👋</h2>

          <p>
          Thank you for reaching out through my portfolio.
          </p>

          <p>
          I have received your message and will respond as soon as possible.
          </p>

          <br>

          <p>Best Regards,</p>

          <h3>Najmun Nahar Anjum</h3>

          <p>MERN Stack Developer</p>

        </div>
      `,
        });

        return NextResponse.json({
            success: true,
            message: "Message sent successfully.",
        });
    } catch (error) {
        console.log(error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to send message.",
            },
            {
                status: 500,
            }
        );
    }
}