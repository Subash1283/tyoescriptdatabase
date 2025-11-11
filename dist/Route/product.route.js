"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const product_controller_1 = require("../controller/product.controller");
const router = express_1.default.Router();
const productController = new product_controller_1.ProductController();
router.post("/", (req, res) => {
    productController.insertProduct(req, res);
});
router.get("/", (req, res) => {
    productController.getProduct(req, res);
});
router.get("/:id", (req, res) => {
    productController.getById(req, res);
});
router.patch("/", (req, res) => {
    productController.updateProduct(req, res);
});
router.delete("/:id", (req, res) => {
    productController.deleteProduct(req, res);
});
exports.default = router;
//# sourceMappingURL=product.route.js.map