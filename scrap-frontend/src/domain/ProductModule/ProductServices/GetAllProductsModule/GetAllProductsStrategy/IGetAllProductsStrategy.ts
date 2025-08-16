import type { IStrategyService } from "../../../../CoreModule/StrategyModule/StrategyService/IStrategyService";

export interface IGetAllProductsStrategy extends IStrategyService {
    checkKeyword(keyword: string): void
}