import type { IErrorFactory } from "../../CoreModule/HandleErrorModule/ErrorFactory/IErrorFactory";
import { HttpStatusService } from "../../CoreModule/HandleErrorModule/HttpStatus/HttpStatusService";
import { StrategyService } from "../../CoreModule/StrategyModule/StrategyService/StrategyService";
import type { IProductStrategy } from "./IProductStrategy";

export class ProductStrategy extends StrategyService implements IProductStrategy {

    constructor(private readonly errorFactory: IErrorFactory) {
        super();
    }

    checkTitle(newTitle: string): void {

        try {

            this.valueLengthIsRight({
                fieldName: "Product Title",
                type: "string",
                value: newTitle,
                checkOnly: true,
                max: undefined,
                min: 1,
                optional: false
            });

        } catch (err: any) {

            throw this.errorFactory.create({
                title: "Title Invalid",
                description: err.message,
                status: HttpStatusService.httpstates[400].status,
                statusDescription: HttpStatusService.httpstates[400].message
            });

        }

    }
    checkReview(newReview?: string): void {
        try {

            this.valueLengthIsRight({
                fieldName: "number of Product Reviews",
                type: "string",
                value: newReview,
                checkOnly: true,
                max: undefined,
                min: 1,
                optional: true
            })

        } catch (err: any) {

            throw this.errorFactory.create({
                title: "Review Invalid",
                description: err.message,
                status: HttpStatusService.httpstates[400].status,
                statusDescription: HttpStatusService.httpstates[400].message
            });

        }

    }
    checkRating(newRating?: string): void {


        try {
            this.valueLengthIsRight({
                fieldName: "Product Rating",
                type: "string",
                value: newRating,
                checkOnly: true,
                max: 3,
                min: 1,
                optional: true
            })

        } catch (err: any) {

            throw this.errorFactory.create({
                title: "Rating Invalid",
                description: err.message,
                status: HttpStatusService.httpstates[400].status,
                statusDescription: HttpStatusService.httpstates[400].message
            });

        }

    }
    checkImageURL(newImageURL?: string): void {

        try {

            this.valueLengthIsRight({
                fieldName: "Product Image",
                type: "string",
                value: newImageURL,
                checkOnly: true,
                max: undefined,
                min: 1,
                optional: false
            })

        } catch (err: any) {

            throw this.errorFactory.create({
                title: "ImageURL Invalid",
                description: err.message,
                status: HttpStatusService.httpstates[400].status,
                statusDescription: HttpStatusService.httpstates[400].message
            });

        }
    }


}