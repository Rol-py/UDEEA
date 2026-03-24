const express = require('express');
const router = express.Router();
const User = require('../models/user');
const QRCode = require("qrcode");
const nodemailer = require("nodemailer");

// Register route
router.post("/register", async (req, res) => {
    const { fullName, email, phone, yearOfStudy, occupation, residence } = req.body;

    if (!fullName || !email) {
        return res.status(400).json({ message: "Name and email are required" });
    }

    try {
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        // Generate unique QR code data
        const qrData = `Name: ${fullName}\nEmail: ${email}\nPhone: ${phone}\nYear of Study: ${yearOfStudy}\nOccupation: ${occupation}\nResidence: ${residence}`;
        const qrCodeImage = await QRCode.toDataURL(qrData);

        // Save user to database
        const newUser = new User({
            fullName,
            email,
            phone,
            yearOfStudy,
            occupation,
            residence,
            qrCode: qrCodeImage
        });

        await newUser.save();

        // Send email with QR code
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Your QR Code",
            html: `<p>Hello ${fullName},</p><p>Please find your QR code attached.</p><img src="${qrCodeImage}" alt="QR Code">`
        });

        res.status(201).json({ message: "User registered successfully", user: newUser });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error registering user", error: error.message });
    }
});

module.exports = router;


// how to connect to frontend:
// In your frontend code, you can use the following endpoint to register a user:
// POST http://localhost:5000/api/register
/*
fetch("http://localhost:5000/api/register", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    fullName: nameInput.value,
    email: emailInput.value
  })
})
.then(res => res.json())
.then(data => alert(data.message))
.catch(err => console.log(err));
*/ 