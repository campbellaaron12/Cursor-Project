# Live Empowered Website

A modern, responsive website for Live Empowered with contact form email functionality.

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Email Settings

1. Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit the `.env` file with your Gmail credentials:
   - `EMAIL_USER`: Your Gmail address (e.g., your-email@gmail.com)
   - `EMAIL_PASS`: Your Gmail App Password (not your regular password)

### 3. Create a Gmail App Password

Since Gmail requires app-specific passwords for third-party applications:

1. Go to your Google Account settings: https://myaccount.google.com/
2. Navigate to Security → 2-Step Verification (must be enabled)
3. Scroll down to "App passwords"
4. Create a new app password for "Mail"
5. Copy the generated password and use it in your `.env` file

### 4. Start the Server

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

The website will be available at `http://localhost:3000`

## Features

- **5 Pages**: Home, About Us, Day Program, Host Home, and Contact
- **Contact Form**: Sends emails to campbellaaron12@gmail.com when submitted
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Airbnb-inspired design with black and yellow color scheme

## File Structure

```
├── index.html          # Home page
├── about.html          # About Us page
├── day-program.html    # Day Program page
├── host-home.html      # Host Home page
├── contact.html        # Contact page
├── styles.css          # All styling
├── script.js           # JavaScript functionality
├── server.js           # Node.js backend server
├── package.json        # Dependencies
└── .env                # Environment variables (create this)
```

## Contact Form

When users submit the contact form, an email will be sent to `campbellaaron12@gmail.com` with:
- Sender's name
- Email address
- Phone number (if provided)
- Subject
- Message content

## Notes

- Make sure to keep your `.env` file secure and never commit it to version control
- The `.env` file is already in `.gitignore` (if using git)
- For production deployment, you'll need to set environment variables on your hosting platform

# Cursor-Project
