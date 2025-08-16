import type { Request, Response, NextFunction } from "express";
import type { IProductController } from "./IProductController";
import type { IGetAllProductsService } from "../../domain/ProductModule/ProductServices/GetAllProductsModule/GetAllProductsService/IGetAllProductsService";

export class ProductController implements IProductController {


    async getAllProducts(
        req: Request,
        res: Response,
        getAllProductsService: IGetAllProductsService
    ) {




        const result = await getAllProductsService.getAllProductsService({ keyword: req.query.keyword as any })
        res.send({ products: result });




    }






}