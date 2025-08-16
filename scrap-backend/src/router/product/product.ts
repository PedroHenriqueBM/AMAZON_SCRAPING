import { Router } from "express";
import productControler from "../../controller/ProductController";

import proxy from "../../domain/CoreModule/ProxyModule/Proxy";
import getAllProductsService from "../../domain/ProductModule/ProductServices/GetAllProductsModule/GetAllProductsService";



const product = Router();

product.get("/scrape", ((req, res, next) => {

    proxy.request({
        req: req,
        res: res,
        next: next,
        function: productControler.getAllProducts,
        services: [getAllProductsService]
    })

}));

export default product;