import { Product } from "../models/products.js";
import { uploadCloudinary } from "../utils/claudinary.js";

export const func = async (req, res) => {
  try {
    console.log(req.files);
    console.log(req.body);
      const {name,price,description,category,subcategory,sizes,date,bestseller}=req.body;
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No files uploaded" });
    }
let sizesArray = [];

if (req.body.sizes) {
  sizesArray = req.body.sizes.split(',').map(s => s.trim());
}

const uploadedImages = [];

for (let file of req.files.image) {
  const result = await uploadCloudinary(file.path);
  if (result) uploadedImages.push(result.secure_url);
}

const product = await Product.create({
  name,
  price,
  description,
  category,
  subcategory,
  sizes: sizesArray,   
  date,
  bestseller,
  image: uploadedImages,
});
console.log(typeof(req.body.sizes))
res.json({
  success: true,
  message: "Product uploaded",
  product
});




  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};