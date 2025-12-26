const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');
const https = require('https');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// Create transporter for sending emails
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Instagram latest post endpoint
app.get('/api/instagram/latest', async (req, res) => {
    try {
        const username = 'liveempoweredutah';
        const profileUrl = `https://www.instagram.com/${username}/`;
        
        // Note: Instagram's public API is limited
        // This is a simplified approach - in production, you'd want to use Instagram's Graph API
        // For now, we'll return instructions or use a stored post URL
        
        // Check if there's a stored latest post URL
        const storedPostUrl = process.env.LATEST_INSTAGRAM_POST || 'https://www.instagram.com/p/DSLohmLj7PJ/?hl=en';
        
        return res.json({
            success: true,
            postUrl: storedPostUrl,
            message: 'Latest post URL retrieved'
        });
    } catch (error) {
        console.error('Error fetching Instagram post:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching Instagram post'
        });
    }
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body;

        // Validate required fields
        if (!name || !email || !subject || !message) {
            return res.status(400).json({ 
                success: false, 
                message: 'Please fill in all required fields' 
            });
        }

        // Email content
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: 'campbellaaron12@gmail.com',
            subject: `Contact Form: ${subject}`,
            html: `
                <h2>New Contact Form Submission</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
                <p><strong>Subject:</strong> ${subject}</p>
                <p><strong>Message:</strong></p>
                <p>${message.replace(/\n/g, '<br>')}</p>
                <hr>
                <p><small>This email was sent from the Live Empowered contact form.</small></p>
            `,
            text: `
                New Contact Form Submission
                
                Name: ${name}
                Email: ${email}
                Phone: ${phone || 'Not provided'}
                Subject: ${subject}
                
                Message:
                ${message}
                
                ---
                This email was sent from the Live Empowered contact form.
            `
        };

        // Send email
        await transporter.sendMail(mailOptions);

        res.json({ 
            success: true, 
            message: 'Thank you for your message! We will get back to you soon.' 
        });
    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ 
            success: false, 
            message: 'There was an error sending your message. Please try again later.' 
        });
    }
});

// Serve the website
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Make sure to set up your .env file with EMAIL_USER and EMAIL_PASS');
});

