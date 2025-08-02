import mongoose from "mongoose";

const usertSchema = new mongoose.Schema(
  {
    fullName: String,
    email: String,
    password: String,
    image: String,
    phone: String,
    address: Array,
    token: String,
    role: {
      type: String,
      default: "customer"
    },
    status: {
      type: String,
      default: "active"
    },
    deleted: {
      type: Boolean,
      default: false
    },
    deleteAt: Date
  },
  {
    timestamps: true
  }
);

const User = mongoose.model('User', usertSchema, 'users')
export default User