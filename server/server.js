const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: "https://your-site-name.netlify.app", // replace with your real Netlify URL
}));

app.use(bodyParser.json());

// POST route for form submission
app.post("/api/submit-form", async (req, res) => {
  const { name, company, email, requirements } = req.body;

  if (!name || !company || !email || !requirements) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }

  // Nodemailer setup (use your Gmail or custom SMTP)
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "bossrevanth550@gmail.com",       // Replace with your Gmail
      pass: "igggilafxkgexdxz",     // Replace with App Password (not your normal Gmail password)
    },
  });

  const mailOptions = {
    from: email,
    to: "bossrevanth550@gmail.com", // Where you want to receive the enquiry
    subject: `New Enquiry from ${name}`,
    html: `
      <h3>New Enquiry Details:</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Company:</strong> ${company}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Requirements:</strong></p>
      <p>${requirements}</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: "Enquiry sent successfully" });
  } catch (error) {
    console.error("Email sending error:", error);
    res.status(500).json({ success: false, message: "Error sending email" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
