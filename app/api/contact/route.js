import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { name, email, phone, Message } = await req.json();
    console.log(name,phone,email,Message)
    if (!name || !email || !phone || !Message) {
      return NextResponse.json(
        { error: 'Missing fields' },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: "care@speedoloan.com", // your email
        pass: "", // app password
      },
    });

    // await transporter.sendMail({
    //   from: `"${name}" <"care@speedoloan.com">`, // MUST be your email
    //   to: "care@speedoloan.com",               // your inbox
    //   replyTo: email,                               // USER email here 
    //   subject: 'New Contact Form Submission',
    //   html: `
    //     <h2>New Contact Request</h2>
    //     <p><strong>Name:</strong> ${name}</p>
    //     <p><strong>Email:</strong> ${email}</p>
    //     <p><strong>Phone:</strong> ${phone}</p>
    //     <p><strong>Message:</strong></p>
    //     <p>${message}</p>
    //   `,
    // });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: 'Mail sending failed' },
      { status: 500 }
    );
  }
}
