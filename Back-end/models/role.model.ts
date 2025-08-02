import mongoose from "mongoose";

const roleSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    permission: {
      type: Array, // Sửa typeof thành type và chỉ định là một mảng các String
      default: [],
    },
    deleted: {
      type: Boolean,  // Sửa typeof thành type
      default: false,
    },
    deletedAt: {
      type: Date,
      default: null, // Thêm giá trị mặc định là null
    },
  },
  {
    timestamps: true
  }
);

const Role = mongoose.model('Role', roleSchema, 'roles'); 

export default Role;