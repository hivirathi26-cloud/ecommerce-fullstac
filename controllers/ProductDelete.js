import { Product } from "../models/products.js";
export const Delete = async (req, res) => {
  try {
    const { name, category } = req.body;

    const deletedProduct = await Product.deleteOne({
      name,
      category
    });

    if (deletedProduct.deletedCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};