import type { IProduct } from "../ProductEntity/IProduct";
import type { IProductProps } from "./IProductProps";

export interface IProductFactory {

    create(props: IProductProps): IProduct;

}