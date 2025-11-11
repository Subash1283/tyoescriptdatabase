import express, { Request, Response } from "express";
import { ProductController } from "../controller/product.controller";

const router = express.Router();
const productController = new ProductController();

// POST /api/products
router.post("/", (req: Request, res: Response) => {
  productController.insertProduct(req, res);
});
router.get("/", (req: Request, res: Response) => {
  productController.getProduct(req, res);
});
router.patch("/", (req: Request, res: Response) => {
  productController.updateProduct(req, res);
});
router.delete("/:id", (req: Request, res: Response) => {
  productController.deleteProduct(req, res);
});


export default router;
