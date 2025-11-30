import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IProduct extends Document {
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
  brand: string;
  stock: number;
  rating: number;
  createdAt: Date;
}

const ProductSchema: Schema = new Schema<IProduct>(
  {
    title: {
      type: String,
      required: [true, "Product title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Product description is required"],
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
    },
    thumbnail: {
      type: String,
      required: [true, "Product thumbnail is required"],
    },
    category: {
      type: String,
      required: [true, "Product category is required"],
    },
    brand: {
      type: String,
      required: [true, "Product brand is required"],
    },
    stock: {
      type: Number,
      required: [true, "Product stock count is required"],
      default: 0,
    },
    rating: {
      type: Number,
      required: [true, "Product rating is required"],
      default: 0,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Prevent model overwrite errors in development
const Product = models.Product || model<IProduct>("Product", ProductSchema);
export default Product;
