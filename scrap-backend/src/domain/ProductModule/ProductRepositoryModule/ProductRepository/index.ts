
import productRepositoryStrategy from "../ProductRepositoryStrategy";
import { ProductRepository } from "./ProductRepository";


const productRepository = new ProductRepository(productRepositoryStrategy);

export default productRepository;