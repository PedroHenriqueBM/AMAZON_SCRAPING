
import type { ICheckEnvironmentsVariablesStrategy } from "../CheckEnvironmentsVariablesStrategy/ICheckEnvironmentVariablesStrategy";
import type { ICheckEnvironmentsVariablesService } from "./ICheckEnvironmentsVariablesService";
import type { IEnviromentsVariables } from "./IEnviromentsVariables";


export class CheckEnvironmentsVariablesService implements ICheckEnvironmentsVariablesService {


    constructor(private checkEnvironmentsVariablesStrategy: ICheckEnvironmentsVariablesStrategy) { }

    checkVariables(env: any): void {

        const variables: IEnviromentsVariables = env;

        try {

            this.checkEnvironmentsVariablesStrategy.valueLengthIsRight({
                fieldName: "VITE_FRONTEND_PORT",
                type: "integer",
                value: Number(variables.VITE_FRONTEND_PORT) || undefined,
                checkOnly: true,
                max: 9000,
                min: 1000,
                optional: false
            })

            this.checkEnvironmentsVariablesStrategy.valueLengthIsRight({
                fieldName: "VITE_API_URL",
                type: "string",
                value: variables.VITE_API_URL,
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