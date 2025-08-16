import errorFactory from "../../CoreModule/HandleErrorModule/ErrorFactory";
import { ProductStrategy } from "./ProductStrategy";


const productStrategy = new ProductStrategy(errorFactory);

export default productStrategy;