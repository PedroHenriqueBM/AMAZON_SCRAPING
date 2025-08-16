
import type { IProduct } from "../../../ProductEntity/IProduct";
import type { IPropsGetAllProductsService } from "./IPropsGetAllProductsService";


export interface IGetAllProductsService {
    getAllProductsService(props: IPropsGetAllProductsService): Promise<IProduct[]>;
}