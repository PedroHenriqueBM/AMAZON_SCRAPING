import type { IGetLegthOfValue } from "./IGetLengthOfValue";

export interface ICheckIfEmitError extends Pick<IGetLegthOfValue, "checkOnly" | "fieldName" | "value" | "type" | "message"> {
    messageDescription: string;
}