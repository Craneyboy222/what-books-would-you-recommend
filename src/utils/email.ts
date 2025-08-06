import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  secure: false,
  auth: {
    user: 'your_email@example.com',
    pass: 'your_email_password'
  }
});

export const sendEmail = async (to, subject, text) => {
  const mailOptions = {
    from: 'your_email@example.com',
    to,
    subject,
    text
  };

  return await transporter.sendMail(mailOptions);
};
