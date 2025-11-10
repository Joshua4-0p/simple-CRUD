import { Router } from "express";
import express from "express";
import { createProduct, getProducts, getProduct, updateProduct, deleteProduct } from "../controllers/product.controller.js";

const productRouter = Router();
productRouter.use(express.json());

productRouter.post("/", createProduct);

productRouter.get("/", getProducts);

productRouter.get("/:id", getProduct);

productRouter.put("/:id", updateProduct);

productRouter.delete('/:id', deleteProduct)

export default productRouter;
