import mongoose from "mongoose";
import { randomBytes, createHmac } from "crypto";
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    resetToken: { type: String },
    email: { type: String, required: true },
    password: { type: String, required: true },
    salt: { type: String },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    imageURL: {
      type: String,
    },
  },
  { timestamps: true }
);
userSchema.pre("save", function (next) {
  const user = this;
  if (!this.password) {
    next();
  }
  const salt = randomBytes(10).toString("hex");
  const hashedPass = createHmac("sha256", salt)
    .update(this.password)
    .digest("hex");
  this.password = hashedPass;
  this.salt = salt;
  next();
});
userSchema.static("matchPassword", async function (email, password) {
  try {
    const user = await this.findOne({ email });
    if (!user) {
      throw new Error("Invalid email or password");
    }
    const userProvidedHash = createHmac("sha256", user.salt)
      .update(password)
      .digest("hex");
    if (userProvidedHash !== user.password) {
      throw new Error("Invalid email or password");
    }
    return user;
  } catch (error) {
    throw error;
  }
});
const User = mongoose.model("user", userSchema);

export default User;
