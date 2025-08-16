import type { IStrategyService } from "../../../CoreModule/StrategyModule/StrategyService/IStrategyService";

export interface IProductRepositoryStrategy extends IStrategyService {

    checkIfExternalServerIsUp(props: { status: number, statusText: string }): void

}