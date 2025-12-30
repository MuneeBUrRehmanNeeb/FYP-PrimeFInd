//imports
import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from "../utils/fileControllers.js";
import { APP_DOMAIN_FOR_RESET } from "../../constants.js";
import {
  createresetToken,
  changePasswordVerifyEmail,
} from "../models/message.templates.js";
import { generateToken } from "./JWT.js";
import { emailBothSides, sendEmail } from "../utils/nodemailer.js";
import {
  newUserRegisteredEmail,
  VerificationEmail,
  welcomeEmail,
} from "../models/message.templates.js";
import OTP from "../models/OTP.model.js";
import User from "../models/user.model.js";

// Controllers

const Signup = async (req, res) => {
  try {
    console.log("hitting");
    const { name, email, password, confirmPassword } = req.body;
    const isRegisteredUser = await User.findOne({ email });
    if (isRegisteredUser) {
      throw new Error("email already registered");
    }
    const { subject, body, otp } = VerificationEmail(name);
    const content = { subject, body };
    const emailRes = await sendEmail(email, content);
    const OTPExists = await OTP.findOne({ email });
    if (OTPExists) {
      await OTP.deleteOne({ email });
    }
    const otpD = await OTP.create({
      name,
      email,
      password,
      email,
      confirmPassword,
      OTP: otp,
    });
    res.status(200).send(otpD);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

const verify = async (req, res) => {
  try {
    const { verificationCode, email } = req.body;
    console.log(verificationCode);
    const foundOTP = await OTP.findOne({ email: email });
    if (!foundOTP) {
      throw new Error("wrong or expired OTP");
    }
    if (verificationCode === foundOTP.OTP) {
      const name = foundOTP.name;
      const password = foundOTP.password;
      const confirmPassword = foundOTP.confirmPassword;
      const user = await User.create({
        name,
        email,
        password,
        confirmPassword,
      });
      const contentForAdmin = newUserRegisteredEmail(user);
      const contentForUser = welcomeEmail(user);
      const ress = await emailBothSides(
        user.email,
        contentForUser,
        contentForAdmin
      );

      res.status(200).send("user created");
    } else {
      throw new Error("wrong OTP");
    }
  } catch (error) {
    res.status(500).send(error.message);
  }
};

const resetRequestHandler = async (req, res) => {
  try {
    const { email } = req.body;
    console.log("Requesting password reset for:", email);
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error("No user with this email is registered");
    }
    const userId = user.id;
    const { subject, body, otp } = changePasswordVerifyEmail(user.name);
    const updatedUser = await User.findOneAndUpdate(
      { email: email },
      { resetToken: otp },
      { new: true }
    );

    const content = { subject, body };
    const emailRes = await sendEmail(email, content);

    return res.status(200).send("Reset Link sent successfully");
  } catch (error) {
    console.log(error);
    return res.status(500).send(error.message);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(email, password);
    console.log(email, password);
    const user = await User.matchPassword(email, password);
    Object.assign(user, { password: null, salt: null });
    const token = generateToken(user);
    console.log(token);
    const role = user.role;
    const data = { user, token, role };
    res.status(200).send(token);
  } catch (error) {
    console.log(error);
    res.status(500).send(error.message);
  }
};

const getUserById = async (req, res) => {
  try {
    const userId = req.params.id;
    console.log(userId);
    const user = await User.find({ _id: userId });
    res.status(200).send(user);
  } catch (error) {
    console.log(error);
    res.status(500).send(error.message);
  }
};

const verifyEmailForForgotPassword = async (req, res) => {
  try {
    const { otp, email } = req.body;
    const user = await User.findOne({ email: email, resetToken: otp });
    if (!user) {
      throw new Error("reset Token Expired or Wrong");
    }
    if (user) {
      const updtuser = await User.findOneAndUpdate(
        { email: email },
        { resetToken: "" },
        { new: true }
      );
      res.status(200).send(updtuser);
    }
  } catch (error) {
    console.log(error);
    res.status(500).send(error.message);
  }
};
const updatePassword = async (req, res) => {
  try {
    const { email, password, confirmPassword } = req.body;
    const user = await User.findOne({ email });
    if (user) {
      user.password = password;
      await user.save();
      res.status(200).send("password changed successfully");
    }
    if (!user) {
      res.status(500).send("no user found with the email");
    }
  } catch (error) {
    res.status(500).send(error.message);
  }
};
const updateUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const updateData = req.body;
    const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
    });
    if (!updatedUser) {
      throw new Error("No user found");
    }
    res.status(200).send(updatedUser);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
const deleteImageController = async (req, res) => {
  try {
    const userId = req.user.user._id;
    console.log("hitting delete image controller");
    console.log("userId: ", userId);
    // const { imageUrl } = req.body;
    const imageUrl = await User.findById(userId).then((user) => user.imageURL);
    if (!imageUrl) {
      throw new Error("missing URL of the img");
    }
    const parts = imageUrl.split("/");
    const filename = parts[parts.length - 1];
    const publicId = filename.split(".")[0];
    await deleteFromCloudinary(publicId);
    await User.findByIdAndUpdate(userId, {
      imageURL: null,
    });
    return res.status(200).send("Image deleted successfully");
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

const replaceImageController = async (req, res) => {
  try {
    console.log("hitting replace image controller");
    const userId = req.user.user._id;
    const file = req.file;
    const oldImageUrl = req.body.oldImageUrl || "";
    if (!file) {
      throw new Error("No file provided");
    }
    let oldPublicId = "";
    if (oldImageUrl) {
      const segments = oldImageUrl.split("/");
      const filename = segments[segments.length - 1];
      oldPublicId = filename.split(".")[0];
    }

    if (oldPublicId) {
      await deleteFromCloudinary(oldPublicId);
    }

    const { urls } = await uploadToCloudinary(file);
    await User.findByIdAndUpdate(userId, {
      imageURL: urls[0], // from upload result
    });
    console.log(urls[0]);
    return res.status(200).send(urls[0]);
  } catch (error) {
    return res.status(500).send(error.message);
  }
};
const getProfileImageController = async (req, res) => {
  try {
    const userId = req.user.user._id;

    const user = await User.findById(userId);
    console.log(user);
    if (!user) {
      throw new Error("No user with the id");
    }
    if (!user.imageURL) {
      return res.status(200).send(null);
      return res.status(200).send(user.imageURL);
    }
    if (user.imageURL) {
      console.log("user image URL: ", user.imageURL);
      return res.status(200).send(user.imageURL);
    }
  } catch (error) {
    return res.status(500).send(error.message);
  }
};
export {
  Signup,
  login,
  verify,
  getUserById,
  updateUser,
  resetRequestHandler,
  verifyEmailForForgotPassword,
  updatePassword,
  replaceImageController,
  deleteImageController,
  getProfileImageController,
};
