import type { IProductStrategy } from "../ProductStrategy/IProductStrategy";
import type { IProduct } from "./IProduct";

export class Product implements IProduct {


    private title!: string;
    private rating?: string;
    private review?: string;
    private imageURL?: string;

    constructor(private readonly productStrategy: IProductStrategy) { }


    getTitle(): string {
        return this.title;
    }
    setTitle(newTitle: string): void {
        this.productStrategy.checkTitle(newTitle);
        this.title = newTitle;
    }
    getRating(): string | undefined {
        return this.rating;
    }
    setRating(newRating?: string): void {
        this.productStrategy.checkRating(newRating);
        this.rating = newRating;
    }
    getReview(): string | undefined {
        return this.review;
    }
    setReview(newReview?: string): void {
        this.productStrategy.checkReview(newReview);
        this.review = newReview;
    }
    getImageURL(): string | undefined {
        return this.imageURL;
    }
    setImageURL(newImageURL?: string): void {
        this.productStrategy.checkImageURL(newImageURL);
        this.imageURL = newImageURL;
    }

    toJSON(): this {
        const copy = { ...this } as any;
        delete copy.productStrategy
        return copy;
    }




}