import type { IStrategyService } from "../../CoreModule/StrategyModule/StrategyService/IStrategyService";

export interface IProductStrategy extends IStrategyService {

    checkTitle(newTitle: string): void;
    checkReview(newReview?: string): void;
    checkRating(newRating?: string): void;
    checkImageURL(newImageURL?: string): void;

}