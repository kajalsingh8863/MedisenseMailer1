require('dotenv').config();




const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const app = express();

// Middleware to parse JSON bodies
app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>{
   res.send({mg:"heloow"})
})

// Create transporter object using SMTP transport
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.APP_EMAIL,
    pass: process.env.APP_EMAIL_PASSWORD
  }
});

// Email sending endpoint
app.post('/send-email', async (req, res) => {
  try {
    const { email, link } = req.body;

    // Check if required fields are present
    if (!email || !link) {
      return res.status(400).json({ message: 'email and text fields are required' });
    }

   
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email' });
    }


    const mailOptions = {
      from: process.env.APP_EMAIL,
      to: email,
      subject: "password rest link",
      html: `<p>here is your Password reset link</p><br> <p>${link}</p>`,
    };

    // Send email
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error.message);
    res.status(500).json({ message: 'Failed to send email', details: error.message });
  }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
