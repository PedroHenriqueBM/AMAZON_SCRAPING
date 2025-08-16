import errorFactory from "../../../CoreModule/HandleErrorModule/ErrorFactory";
import { ProductRepositoryStrategy } from "./ProductRepositoryStrategy";


const productRepositoryStrategy = new ProductRepositoryStrategy(errorFactory);

export default productRepositoryStrategy;