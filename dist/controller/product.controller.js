"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductController = void 0;
const product_service_1 = require("../services/product.service");
class ProductController {
    productService;
    constructor() {
        this.productService = new product_service_1.productService();
    }
    async insertProduct(request, response) {
        // let product = new Product(request.body.id,request.body.name,request.body.price,request.body.description,request.body.quantity);
        const result = await this.productService.insertProduct(request.body);
        response
            .status(201)
            .json({ message: "Product has been inserted successfully",
            data: result
        });
    }
    async getProduct(request, response) {
        const result = await this.productService.getAll();
        response
            .status(202)
            .json({ message: "Product has been fetched successfully",
            data: result
        });
    }
    async updateProduct(request, response) {
        const result = await this.productService.updateProduct(request.body, parseInt(request.params.id));
        response
            .status(200)
            .json({ message: "Product has been fetched successfully",
            data: result
        });
    }
    async deleteProduct(request, response) {
        const result = await this.productService.deleteProduct(parseInt(request.params.id));
        response
            .status(200)
            .json({ message: "Product has been deleted successfully",
            data: result
        });
    }
    async getById(request, response) {
        const result = await this.productService.getProductById(parseInt(request.params.id));
        response
            .status(200)
            .json({ message: "products fetched",
            data: result
        });
    }
}
exports.ProductController = ProductController;
//# sourceMappingURL=product.controller.js.map