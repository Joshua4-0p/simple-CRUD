import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      minlength: 3,
      maxlength: 100,
      trim: true,
      required: [true, "Product name is required"],
    },
    quantity: {
      type: Number,
      required: [true, "Must specify the quantity of product"],
      default: 0,
    },
    price: {
      type: Number,
      required: [true, "Must specify the price of product"],
    },
    image: {
      type: String,
      required: false,
    },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

//module.exports = Product; // here you're exporting the model as a CommonJS module
export default Product; // here you're exporting the model as an ES module
