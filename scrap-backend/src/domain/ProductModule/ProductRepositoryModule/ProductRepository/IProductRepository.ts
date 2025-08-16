import type { IProduct } from "../../ProductEntity/IProduct";
import type { IProductFactory } from "../../ProductFactory/IProductFactory";

export interface IProductRepository {

    getAllProducts(keyword: string, productFactory: IProductFactory): Promise<IProduct[]>;

}
