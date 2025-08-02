import nodemailer from 'nodemailer';

interface MailOptions {
  email: string;
  subject: string;
  html: string;
}

const sendMail = async ({ email, subject, html }: MailOptions): Promise<any> => {
  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.email.com', 
      service: 'Gmail',
      auth: {
        user: process.env.EMAIL_USER || "",
        pass: process.env.EMAIL_PASS || ""
      }
    });

    const message = {
      from: 'Tiệm bánh xinh QBBy',
      to: email,
      subject: subject,
      html: html
    };

    const result = await transporter.sendMail(message);
    return result;
  } catch (error) {
    console.error("Gửi email thất bại:", error);
    throw error;
  }
};

export default sendMail;
