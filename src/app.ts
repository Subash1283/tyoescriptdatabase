import express from "express";
import dotenv from "dotenv";

import router from "./Route/product.route";
dotenv.config();

const app = express();
app.use(express.json());
app.use("/product",router);

export default app;
