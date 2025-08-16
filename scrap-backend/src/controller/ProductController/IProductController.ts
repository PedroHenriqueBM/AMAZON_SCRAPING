import type { IGetAllProductsService } from "../../domain/ProductModule/GetAllProductsModule/GetAllProductsService/IGetAllProductsService";
import type { Request, Response } from 'express';

export interface IProductController {

    getAllProducts(
        req: Request,
        res: Response,
        getAllProductsService: IGetAllProductsService
    ): void;

}