const nodemailer = require("nodemailer");

class MailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
      }
    });
  }

  async send(to, subject, html) {
    return this.transporter.sendMail({
      from: `"Task Manager" <${process.env.MAIL_USER}>`,
      to,
      subject,
      html
    });
  }

  buildTaskEmail(task) {
    return `
      <h2>${task.title}</h2>
      <p><b>Description:</b> ${task.description || ""}</p>
      <p><b>Status:</b> ${task.status}</p>
      <p><b>Priority:</b> ${task.priority}</p>
      <p><b>Start:</b> ${task.startDate || "N/A"}</p>
      <p><b>Due:</b> ${task.dueDate || "N/A"}</p>
      <p><b>Created:</b> ${new Date(task.createdAt).toLocaleString()}</p>
    `;
  }
}

module.exports = MailService;
