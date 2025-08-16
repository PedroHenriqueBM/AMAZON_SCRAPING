import { Error } from "../ErrorEntity/Error";
import type { IError } from "../ErrorEntity/IError";
import type { IErrorProps } from "./IErrorProps";
import type { IErrorFactory } from "./IErrorFactory";

export class ErrorFactory implements IErrorFactory {

    create(props: IErrorProps): IError {
        const err = new Error();

        if (props?.code) {
            err.setCode(props?.code);
        } else {
            err.setCode(crypto.randomUUID());
        }
        err.setDateTime(props.datetime);
        err.setDescription(props.description);
        err.setStatus(props.status);
        err.setStatusDescription(props.statusDescription);
        err.setTitle(props.title);
        err.setUser(props.user);
        return err;
    }



}