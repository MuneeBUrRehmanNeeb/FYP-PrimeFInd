import {APP_NAME} from '../../constants.js'

const createOTP=()=>{
    let   otp = '';
    const characters='0123456789';
    for (let i = 0; i < 6; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        otp += characters[randomIndex];
    }
    return otp;
}
const createresetToken=()=>{
    let   resetToken = '';
    const characters='0123456789abcdefghijklmnoppqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let i = 0; i < 32; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        resetToken += characters[randomIndex];
    }
    return resetToken;
}

const welcomeEmail =(user)=>{
    const recieverName = user.name;
    const subject = `Welcome to ${APP_NAME}, ${user.name} 🎉`
const body = ` 
Hi ${recieverName},
Congratulations! Your account has been successfully created. 🎊 We're excited to have you join ${APP_NAME} and can't wait for you to explore all the amazing features we offer.`;
const content = {subject,body};
return content;
}
const changePasswordVerifyEmail=(userName)=>{
    const otp = createOTP();
    const subject = `OTP for Password Reset Verification from ${APP_NAME}`
    let validForMinutes = 10;
 
const body = `Hi ${userName},

We received a request to reset your password. To verify your identity, please use the One-Time Password (OTP) below:

Your OTP is: ${otp}

This OTP will expire in ${validForMinutes} minutes. Please use it within the given time frame to reset your password.

If you did not request a password reset, please ignore this message.

If you need further assistance, feel free to reach out to our support team.

Best regards,
${APP_NAME} Team`;
const content = {subject,body,otp};
return content;
}
const VerificationEmail=(userName)=>{
    const otp = createOTP();
    const subject = `Welcome to ${APP_NAME}, ${userName}🎉`
    let validForMinutes = 10;
 
const body = `Hi ${userName},

Thank you for signing up with ${APP_NAME}! To verify your email, please use the OTP (One-Time Password) below:

🔹 Your OTP: ${otp}

This OTP is valid for ${validForMinutes} minutes. Please enter it on the verification page to activate your account.

If you didn’t request this, please ignore this email.

For any assistance, feel free to contact us at ${process.env.NODEMAILER_EMAIL}.

Best regards,
${APP_NAME} Team`;
const content = {subject,body,otp};
return content;
}

const newUserRegisteredEmail=(user)=>{
    const date = todayDateInUSSFormat();
    const userName = user.name;
    const subject = `📌 New User Registered on ${APP_NAME} 🎉`
const body = ` 
Hi Admin,
A new user has just registered on ${APP_NAME}! Here are the details:
👤 Name: ${userName}
📧 Email: ${user.email}
📅 Registration Date: ${date}
If any action is required, please proceed accordingly.

Best regards,
${APP_NAME} Team`;
const content = {subject,body};
return content;
}

const resetPasswordMessage=(resetLink,customer)=>{
    const date = todayDateInUSSFormat();
    const customerName = customer.name;
    const subject = ` 📌 Subject: Reset Your Password `
    const body = ` 
    Hi ${customerName},

We received a request to reset your password. Click the link below to set a new password:

🔗 ${resetLink}

This link will expire in 1 hour. If you didn’t request a password reset, please ignore this email.

For security reasons, do not share this link with anyone.

Thank you,  
${APP_NAME} Team`;
    const content = {subject,body};
    return content;
}
const todayDateInUSSFormat=()=>{
    const today = new Date();
    const formatter = new Intl.DateTimeFormat("en-US", { month: "2-digit", day: "2-digit", year: "numeric" });
    const date= formatter.format(today);
   return date;    
}

const userContactRequest=(user,message)=>{
const date = todayDateInUSSFormat();
const subject = ` 📌 Subject: User Contact Request via Email`
const body = ` 
Dear Admin,

You have received a new contact request from a user via email. Below are the details:

User Details:

Name: ${user.name}

Email: ${user.email}

Message:${message}

Action Required:Please review the user's request and respond accordingly.

Best Regards,
${APP_NAME} Team`;
const content = {subject,body};
return content;
}

const userContactRequestConfirm = (user,message)=>{
    const date = todayDateInUSSFormat();
const subject = `  Subject: Confirmation: Your Email Has Been Received`
const body = ` 
Dear ${user.name},

Thank you for reaching out to us. We have successfully received your email and will review your request shortly.

Your Submitted Details:

Name: ${user.name}

Email: ${user.email}

Message:${message}

We will get back to you as soon as possible. If you need further assistance, feel free to contact us again.

Best Regards,
${APP_NAME} Team`;
const content = {subject,body};
return content;
}
export {welcomeEmail,VerificationEmail,newUserRegisteredEmail,userContactRequest,userContactRequestConfirm,createresetToken,resetPasswordMessage,changePasswordVerifyEmail}