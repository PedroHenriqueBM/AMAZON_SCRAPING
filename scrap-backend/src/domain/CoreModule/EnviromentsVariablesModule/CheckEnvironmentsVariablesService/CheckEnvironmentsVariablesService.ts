import type { ErrorInfo } from "react";
import type { ICheckEnvironmentsVariablesStrategy } from "../CheckEnvironmentsVariablesStrategy/ICheckEnvironmentVariablesStrategy";
import type { ICheckEnvironmentsVariablesService } from "./ICheckEnvironmentsVariablesService";
import type { IEnviromentsVariables } from "./IEnviromentsVariables";


export class CheckEnvironmentsVariablesService implements ICheckEnvironmentsVariablesService {


    constructor(private checkEnvironmentsVariablesStrategy: ICheckEnvironmentsVariablesStrategy) { }

    checkVariables(): void {

        const variables: IEnviromentsVariables = process.env as any;

        try {

            this.checkEnvironmentsVariablesStrategy.valueLengthIsRight({
                fieldName: "PORT",
                type: "integer",
                value: Number(variables.PORT) || undefined,
                checkOnly: true,
                max: 9000,
                min: 1000,
                optional: false
            })

            this.checkEnvironmentsVariablesStrategy.valueLengthIsRight({
                fieldName: "AMAZON_URL",
                type: "string",
                value: variables.AMAZON_URL,
                checkOnly: true,
                max: undefined,
                min: 1,
                optional: false
            })

        } catch (err: any) {
            throw new Error("Environment variables: " + err.message);
        }

    }

}