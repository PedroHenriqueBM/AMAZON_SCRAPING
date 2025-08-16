


import type { IErrorFactory } from "../../../../CoreModule/HandleErrorModule/ErrorFactory/IErrorFactory";
import { HttpStatusService } from "../../../../CoreModule/HandleErrorModule/HttpStatus/HttpStatusService";
import { StrategyService } from "../../../../CoreModule/StrategyModule/StrategyService/StrategyService";
import type { IGetAllProductsStrategy } from "./IGetAllProductsStrategy";

export class GetAllProductsStrategy extends StrategyService implements IGetAllProductsStrategy {

    constructor(private readonly errorFactory: IErrorFactory) {
        super();
    }

    checkKeyword(keyword: string): void {
        try {
            this.valueLengthIsRight({
                fieldName: "keyword",
                type: "string",
                value: keyword,
                checkOnly: true,
                max: undefined,
                min: 1,
                optional: false
            })
        } catch (err: any) {

            throw this.errorFactory.create({
                title: "Keyword Invalid",
                description: err.message,
                status: HttpStatusService.httpstates[400].status,
                statusDescription: HttpStatusService.httpstates[400].message
            }).toJSON();

        }

    }


}