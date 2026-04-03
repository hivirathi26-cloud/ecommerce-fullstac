import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: [String],
  description:String,
  category:String,
  subcategory:String,
  sizes:[String],
  date:String,
  bestseller:String,
  
});

export const Product= mongoose.model("Product", productSchema);