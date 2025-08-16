import type { IError } from "../../HandleErrorModule/ErrorEntity/IError";
import type { IErrorFactory } from "../../HandleErrorModule/ErrorFactory/IErrorFactory";
import { HttpStatusService } from "../../HandleErrorModule/HttpStatus/HttpStatusService";
import type { IPropsRequestProxy } from "./IPropsRequestProxy";
import type { IProxy } from "./IProxy";

export class Proxy implements IProxy {


    constructor(
        private errorFactory: IErrorFactory
    ) { }



    async request(props: IPropsRequestProxy): Promise<void> {

        try {

            await props.function(props.req, props.res, ...props.services);

        } catch (err: any) {



            let errorResponse: IError;
            const user = "pedro";
            const dateNow = new Date()

            if (err["code"]) {


                errorResponse = this.errorFactory.create({
                    description: err["description"],
                    title: err["title"],
                    status: err["status"],
                    statusDescription: err["statusDescription"],
                    datetime: dateNow,
                    user: user
                });

            } else {

                const newError = this.errorFactory.create({
                    description: err?.message || "Error unexpected",
                    title: err?.name?.toString() || "Error unexpected",
                    status: HttpStatusService.httpstates[500].status,
                    statusDescription: HttpStatusService.httpstates[500].message,
                    datetime: dateNow,
                    user: user
                });

                errorResponse = newError;
            }


            props.res.status(errorResponse.getStatus()).send(errorResponse.send());

        }


    }





}