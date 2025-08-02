import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: String,
    slug: String,        // Dùng cho URL thân thiện
    description: String,
    price: Number,
    discount: Number,                         // Giảm giá theo %
    category: String,                    // Loại: pizza, nước uống, bánh ngọt,...
    tags: Array,  // Dùng cho search nhanh
    images: Array,
    status: {
      type: String,
      default: "active"
    },
    stock: Number,
    rating: Number,
    position: Number,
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

const Product = mongoose.model('Product', productSchema, 'products')
export default Product;