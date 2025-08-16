
import type { IProduct } from "../../ProductEntity/IProduct";
import type { IProductFactory } from "../../ProductFactory/IProductFactory";
import type { IProductRepository } from "./IProductRepository";
import axios from "axios";

export class ProductRepository implements IProductRepository {

    constructor() { }




    private async getAllProductsFromApi(keyword: string, productFactory: IProductFactory): Promise<IProduct[]> {


        const apiUrl = import.meta.env.VITE_API_URL as string;

        const result: any = await axios.get(`${apiUrl}?keyword=${encodeURIComponent(keyword)}`);
        let products: IProduct[] = [];
        if (result.status >= 400) {

            throw result.data;

        } else {

            result.data["products"].forEach((element: any) => {
                products.push(productFactory.create(element))
            });


        }



        return products;





    }

    async getAllProducts(keyword: string, productFactory: IProductFactory): Promise<IProduct[]> {

        return await this.getAllProductsFromApi(keyword, productFactory);

    }

}