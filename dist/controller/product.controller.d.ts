import { productService } from "../services/product.service";
import { Request, Response } from "express";
export declare class ProductController {
    productService: productService;
    constructor();
    insertProduct(request: Request, response: Response): Promise<void>;
    getProduct(request: Request, response: Response): Promise<void>;
    updateProduct(request: Request, response: Response): Promise<void>;
    deleteProduct(request: Request, response: Response): Promise<void>;
    getById(request: Request, response: Response): Promise<void>;
}
//# sourceMappingURL=product.controller.d.ts.map