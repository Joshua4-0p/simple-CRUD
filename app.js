import express from "express";
import { PORT } from "./config/env.js";
import connectDB from "./database/mongodb.js";
import productRouter from "./router/product.router.js";

const app = express();

//middleware
app.use(express.json());

//routes
app.use('/api/products', productRouter);
app.get("/", (req, res) => {
  res.send("Hello world");
});

app.listen(PORT, async () => {

  await connectDB();

      console.log(`Server is running on http://localhost:${PORT}`);
    });

export default app;
