import express from "express";
import cors from "cors";
import Database from "better-sqlite3";
import nodemailer from "nodemailer";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;
const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL || "info@digitiran.co.za";

// Middleware
app.use(cors());
app.use(express.json());

// Initialize SQLite database
const db = new Database(path.join(__dirname, "contacts.db"));

// Create contacts table if it doesn't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

console.log("Database initialized with contacts table.");

// Email transporter configuration
// UPDATE these settings with your actual SMTP credentials
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.SMTP_USER || "your-email@gmail.com",
    pass: process.env.SMTP_PASS || "your-app-password",
  },
});

// Send email notification for all form submissions
const sendEmailNotification = async ({ name, email, subject, message }) => {
  const mailOptions = {
    from: process.env.SMTP_USER || "your-email@gmail.com",
    to: NOTIFICATION_EMAIL,
    replyTo: email,
    subject: `New Contact Form: ${subject}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #008b8b; border-bottom: 2px solid #008b8b; padding-bottom: 10px;">
          New Contact Form Submission
        </h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr>
            <td style="padding: 10px; font-weight: bold; color: #333; width: 100px;">Name:</td>
            <td style="padding: 10px; color: #555;">${name}</td>
          </tr>
          <tr style="background-color: #f9f9f9;">
            <td style="padding: 10px; font-weight: bold; color: #333;">Email:</td>
            <td style="padding: 10px; color: #555;"><a href="mailto:${email}">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; color: #333;">Subject:</td>
            <td style="padding: 10px; color: #555;">${subject}</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 15px; background-color: #f5f5f5; border-left: 4px solid #008b8b; border-radius: 4px;">
          <p style="font-weight: bold; color: #333; margin-bottom: 8px;">Message:</p>
          <p style="color: #555; white-space: pre-wrap;">${message}</p>
        </div>
        <p style="margin-top: 20px; font-size: 12px; color: #999;">
          This email was sent from the Digititan Holdings website contact form.
        </p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};

// POST - Submit a new contact form
app.post("/api/contacts", async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validation
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    // Save to database
    const stmt = db.prepare(
      "INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)"
    );
    const result = stmt.run(name, email, subject, message);

    // Send email notification
    try {
      await sendEmailNotification({ name, email, subject, message });
      console.log(`Email sent to ${NOTIFICATION_EMAIL}`);
    } catch (emailErr) {
      console.error("Failed to send email (form still saved):", emailErr.message);
    }

    res.status(201).json({
      success: true,
      message: "Contact form submitted successfully.",
      id: result.lastInsertRowid,
    });
  } catch (err) {
    console.error("Error saving contact:", err);
    res.status(500).json({ error: "Failed to save contact form." });
  }
});

// GET - Retrieve all contact submissions
app.get("/api/contacts", (req, res) => {
  try {
    const contacts = db.prepare("SELECT * FROM contacts ORDER BY created_at DESC").all();
    res.json(contacts);
  } catch (err) {
    console.error("Error fetching contacts:", err);
    res.status(500).json({ error: "Failed to fetch contacts." });
  }
});

// GET - Retrieve a single contact by ID
app.get("/api/contacts/:id", (req, res) => {
  try {
    const contact = db.prepare("SELECT * FROM contacts WHERE id = ?").get(req.params.id);
    if (!contact) {
      return res.status(404).json({ error: "Contact not found." });
    }
    res.json(contact);
  } catch (err) {
    console.error("Error fetching contact:", err);
    res.status(500).json({ error: "Failed to fetch contact." });
  }
});

// DELETE - Delete a contact by ID
app.delete("/api/contacts/:id", (req, res) => {
  try {
    const result = db.prepare("DELETE FROM contacts WHERE id = ?").run(req.params.id);
    if (result.changes === 0) {
      return res.status(404).json({ error: "Contact not found." });
    }
    res.json({ success: true, message: "Contact deleted successfully." });
  } catch (err) {
    console.error("Error deleting contact:", err);
    res.status(500).json({ error: "Failed to delete contact." });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API endpoints:`);
  console.log(`  POST   http://localhost:${PORT}/api/contacts`);
  console.log(`  GET    http://localhost:${PORT}/api/contacts`);
  console.log(`  GET    http://localhost:${PORT}/api/contacts/:id`);
  console.log(`  DELETE http://localhost:${PORT}/api/contacts/:id`);
});
