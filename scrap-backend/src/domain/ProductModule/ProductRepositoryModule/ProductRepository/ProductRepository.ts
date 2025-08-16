
import axios, { type AxiosResponse } from "axios";
import type { IProduct } from "../../ProductEntity/IProduct";
import type { IProductFactory } from "../../ProductFactory/IProductFactory";
import type { IProductRepository } from "./IProductRepository";
import type { IProductRepositoryStrategy } from "../ProductRepositoryStrategy/IProductRepositoryStrategy";
import { JSDOM } from 'jsdom'


export class ProductRepository implements IProductRepository {

    constructor(private productRepositoryStrategy: IProductRepositoryStrategy) { }

    private async requestProductsFromAmazon(keyword: string): Promise<AxiosResponse<any, any> | void> {


        const amazonUrl = process.env.AMAZON_URL as string;
        const headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
            'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
            'Accept-Encoding': 'gzip, deflate, br',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
            'Connection': 'keep-alive',
            'Upgrade-Insecure-Requests': '1',
            'Sec-Fetch-Dest': 'document',
            'Sec-Fetch-Mode': 'navigate',
            'Sec-Fetch-Site': 'none',
            'Sec-Fetch-User': '?1',
            'Referer': 'https://www.amazon.com.br/',
            'DNT': '1'
        };

        try {


            const result = await axios.get(`${amazonUrl}/s?k=${encodeURIComponent(keyword)}`, {
                headers: headers
            });

            this.productRepositoryStrategy.checkIfExternalServerIsUp({ status: result.status, statusText: result.statusText });
            return result.data;

        } catch (err: any) {




            this.productRepositoryStrategy.checkIfExternalServerIsUp({ status: err.status, statusText: err.statusText || "unexpected error" });

        }



    }

    private extractPropertiesFromHttpProductAmazom(element: Element, productFactory: IProductFactory): IProduct {

        let productHTML = element;

        const titleElem = element.getElementsByClassName('a-size-base-plus a-spacing-none a-color-base a-text-normal').item(0);
        const title = (titleElem ? titleElem.textContent.trim() : undefined) as string;

        const ratingElem = productHTML.querySelector('span.a-icon-alt');;
        const rating = ratingElem ? ratingElem.textContent.trim().slice(0, 3) : undefined;

        const reviewsElem = productHTML.querySelector('a[href*="customerReviews"] span');
        const review = reviewsElem ? reviewsElem.textContent.trim() : undefined;

        const imgElem: any = productHTML.querySelector('img.s-image');
        const imageURL = (imgElem ? imgElem.src : undefined) as string;

        let product = productFactory.create({ title, rating, review, imageURL });

        return product;
    }

    private parseHttpProductAmazonResponse(result: any, productFactory: IProductFactory): IProduct[] {

        const domResponse = new JSDOM(result).window;

        const getProductCards: NodeListOf<Element> = domResponse.document.querySelectorAll('[role="listitem"][data-asin]');;



        let products: IProduct[] = [];

        for (let i = 0; i < getProductCards.length; i++) {

            let product = this.extractPropertiesFromHttpProductAmazom(getProductCards.item(i), productFactory);
            products.push(product);
        }

        return products;
    }

    private async getAllProductsFromAmazon(keyword: string, productFactory: IProductFactory): Promise<IProduct[]> {



        const result = await this.requestProductsFromAmazon(keyword);
        const products = this.parseHttpProductAmazonResponse(result, productFactory);
        return products;


    }

    async getAllProducts(keyword: string, productFactory: IProductFactory): Promise<IProduct[]> {

        return await this.getAllProductsFromAmazon(keyword, productFactory);

    }

}