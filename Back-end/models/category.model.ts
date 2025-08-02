import mongoose from "mongoose";

const categorytSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    image: String,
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

const Category = mongoose.model('Category', categorytSchema, 'categories')
export default Category