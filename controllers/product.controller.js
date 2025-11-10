import Product from "../models/product.model.js";

//POST(create) product 
const createProduct = async (req, res) => {
  try {
    //I made an asynchronous function becasue it may take time to be executed
    const product = await Product.create(req.body);
    return res.status(201).json(product);
  } catch (error) {
    //We're throwing an error message in the json format so using an object called message displaying the error message
    return res.status(500).json({ message: error.message }); // Internal Server Error
  }
};

//GET all products
const getProducts = async (req, res) => {
  try {
    const products = await Product.find({}); //Product.find({}) is used to get/find all products from the database
    return res.status(201).json(products);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

//GET a specific product by id
const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    return res.status(201).json(product);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

//PUT(update) a specific product
const updateProduct = async (req, res) => {
  try {
    //the below approach is good but longer to update a product
    /*
        const product = await Product.findById(req.params.id);
        product.name = req.body.name;
        product.quantity = req.body.quantity;
        product.price = req.body.price;
        product.image = req.body.image; 
    */

    const product = await Product.findByIdAndUpdate(req.params.id, req.body); //this method allows partial updates

    //here we're checking if the product exists
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    //now you're to save the updated products in another variable just for proper response
    //the updated product get the updates of a specific product tracks by an id
    const updatedProduct = await Product.findById(req.params.id);
    //status 201, means succesful results
    return res.status(201).json(updatedProduct);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

//DELETE a specific product
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(400).json({ message: "product not found" });
    }

    //to return all present product inthe Product collection
    const presentProduct = await Product.find({});
    return res.status(201).json(presentProduct);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
export default {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
};
