import nodemailer from "nodemailer";

const sendEmail = async (receiverEmail, content) => {
  try {
    let service = receiverEmail.split("@")[1].split(".")[0];
    const { body, subject } = content;
    const transport = nodemailer.createTransport({
      service,
      auth: {
        user: process.env.NODEMAILER_EMAIL,
        pass: process.env.NODEMAILER_PASS,
      },
      tls: {
        rejectUnauthorized: false, 
      },
    });

    const mailOpts = {
      from: process.env.NODEMAILER_EMAIL,
      to: receiverEmail,
      subject,
      text: body,
    };

    // Send email
    await transport.sendMail(mailOpts);
    return { success: true, message: "Email sent successfully" };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, message: error.message };
  }
};

const emailBothSides = async (userEmail, contentForUser, contentForCompany) => {
  try {
    const companyEmail = process.env.NODEMAILER_EMAIL;
    await sendEmail(userEmail, contentForUser);
    await sendEmail(companyEmail, contentForCompany);
  } catch (error) {
    throw new Error(error);
  }
};
export { sendEmail, emailBothSides };
