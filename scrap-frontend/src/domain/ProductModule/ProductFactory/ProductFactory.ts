
import type { IProduct } from "../ProductEntity/IProduct";
import type { IProductProps } from "./IProductProps";
import { Product } from "../ProductEntity/Product";
import type { IProductStrategy } from "../ProductStrategy/IProductStrategy";
import type { IProductFactory } from "./IProductFactory";

export class ProductFactory implements IProductFactory {


    constructor(private readonly productStrategy: IProductStrategy) { }

    create(props: IProductProps): IProduct {

        const product = new Product(this.productStrategy);

        product.setTitle(props.title);
        product.setReview(props.review);
        product.setRating(props.rating);
        product.setImageURL(props.imageURL);

        return product;
    }

}


