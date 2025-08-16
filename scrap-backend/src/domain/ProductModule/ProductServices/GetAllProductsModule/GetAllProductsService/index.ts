import { GetAllProductsService } from "./GetAllProductsService";

import getAllProductsStrategy from "../GetAllProductsStrategy";
import productFactory from "../../../ProductFactory";
import productRepository from "../../../ProductRepositoryModule/ProductRepository";


const getAllProductsService = new GetAllProductsService(
    productRepository,
    productFactory,
    getAllProductsStrategy
)

export default getAllProductsService;