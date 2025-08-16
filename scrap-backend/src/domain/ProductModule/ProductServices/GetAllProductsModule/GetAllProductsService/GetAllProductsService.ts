
import type { IProduct } from "../../../ProductEntity/IProduct";
import type { IProductFactory } from "../../../ProductFactory/IProductFactory";
import type { IProductRepository } from "../../../ProductRepositoryModule/ProductRepository/IProductRepository";
import type { IGetAllProductsStrategy } from "../GetAllProductsStrategy/IGetAllProductsStrategy";
import type { IGetAllProductsService } from "./IGetAllProductsService";
import type { IPropsGetAllProductsService } from "./IPropsGetAllProductsService";

export class GetAllProductsService implements IGetAllProductsService {

    constructor(
        private readonly productRepository: IProductRepository,
        private readonly productFactory: IProductFactory,
        private readonly getAllProductsStrategy: IGetAllProductsStrategy
    ) { }

    async getAllProductsService(props: IPropsGetAllProductsService): Promise<IProduct[]> {


        this.getAllProductsStrategy.checkKeyword(props.keyword);
        return await this.productRepository.getAllProducts(props.keyword, this.productFactory)






    }

}