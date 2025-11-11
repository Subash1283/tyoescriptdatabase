import { productService } from "../services/product.service";
import { Product } from "../models/product.model";
import { Request, Response } from "express";
export class ProductController {
  productService: productService;
  constructor() {
    this.productService = new productService();
  }
  async insertProduct(request: Request, response: Response): Promise<void> {
    // let product = new Product(request.body.id,request.body.name,request.body.price,request.body.description,request.body.quantity);
    const result = await this.productService.insertProduct(request.body);
    response
      .status(201)
      .json({ message: "Product has been inserted successfully" ,
        data: result
      });
  }
  async getProduct(request:Request,response:Response):Promise<void>{
    const result = await this.productService.getAll();
       response
      .status(202)
      .json({ message: "Product has been fetched successfully" ,
        data: result
      });
  }
   async updateProduct(request:Request,response:Response):Promise<void>{
    const result = await this.productService.updateProduct(request.body,parseInt(request.params.id!));
       response
      .status(200)
      .json({ message: "Product has been fetched successfully" ,
        data: result
      });
  }
   async deleteProduct(request:Request,response:Response):Promise<void>{
    const result = await this.productService.deleteProduct(parseInt(request.params.id!));
       response
      .status(200)
      .json({ message: "Product has been deleted successfully" ,
        data: result
      });
  }
   async getById(request:Request,response:Response):Promise<void>{
    const result = await this.productService.getProductById(parseInt(request.params.id!));
       response
      .status(200)
      .json({ message: "products fetched" ,
        data: result
      });
  }

}
