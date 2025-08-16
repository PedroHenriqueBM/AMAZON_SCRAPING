
import errorFactory from "../../../../CoreModule/HandleErrorModule/ErrorFactory";
import { GetAllProductsStrategy } from "./GetAllProductsStrategy";

const getAllProductsStrategy = new GetAllProductsStrategy(errorFactory);

export default getAllProductsStrategy;