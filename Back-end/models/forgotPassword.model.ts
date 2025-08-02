import mongoose from "mongoose";

const forgotPasswordSchema = new mongoose.Schema(
  {
    email: String,
    otp: String,
    expireAt: {
      type: Date,
      expires: 180
    },
  },
  {
    timestamps: true
  }
)

const ForgotPassword = mongoose.model("ForgotPassword", forgotPasswordSchema, "forgotPassword");
export default ForgotPassword;