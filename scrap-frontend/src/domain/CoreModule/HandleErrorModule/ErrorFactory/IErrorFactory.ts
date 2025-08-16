import type { IError } from "../ErrorEntity/IError";
import type { IErrorProps } from "./IErrorProps";

export interface IErrorFactory {
    create(props: IErrorProps): IError;
}