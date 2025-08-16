import productStrategy from "../ProductStrategy";
import { ProductFactory } from "./ProductFactory";

const productFactory = new ProductFactory(productStrategy);

export default productFactory;