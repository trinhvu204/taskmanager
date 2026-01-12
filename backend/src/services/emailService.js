
const nodemailer = require('nodemailer');
const config = require('../config/setting.json'); 

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: config.email.user,
        pass: config.email.pass
    }
});

const sendMailNotification = async (toEmail, subject, htmlContent) => {
    try {
        if (!toEmail) return;
        
        await transporter.sendMail({
            from: '"Task Manager System" <no-reply@taskmanager.com>',
            to: toEmail,
            subject: subject,
            html: htmlContent 
        });
        
        console.log("📧 Đã gửi email tới: " + toEmail);
    } catch (error) {
        console.error("❌ Lỗi gửi email:", error);
    }
};

module.exports = { sendMailNotification };