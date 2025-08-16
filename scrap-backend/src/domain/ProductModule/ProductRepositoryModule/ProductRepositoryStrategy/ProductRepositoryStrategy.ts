import type { IErrorFactory } from "../../../CoreModule/HandleErrorModule/ErrorFactory/IErrorFactory";
import { StrategyService } from "../../../CoreModule/StrategyModule/StrategyService/StrategyService";
import type { IProductRepositoryStrategy } from "./IProductRepositoryStrategy";

export class ProductRepositoryStrategy extends StrategyService implements IProductRepositoryStrategy {


    constructor(private errorFactory: IErrorFactory) {
        super();
    }


    checkIfExternalServerIsUp(props: { status: number, statusText: string }): void {

        if (props.status >= 500) {
            throw this.errorFactory.create({
                status: props.status,
                statusDescription: props.statusText,
                description: "External server isn't responding",
                title: "Communication error with Amazon server"
            })
        }

    }


}