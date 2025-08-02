import mongoose from "mongoose";

const accountSchema = new mongoose.Schema(
  {
    fullName: String,
    email: String,
    password: String,
    token: String,
    phone: String,
    thumbnail: String,
     role_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Role' // Tham chiếu đến model 'Role'
    },
    status: String,
    deleted: {
      type: Boolean,
      default: false
    },
    deletedAt: Date,
    
  },
  {
    timestamps: true
  }
)
const Account = mongoose.model('Account', accountSchema, 'accounts')

export default Account;