import type { IPropsValueLenghtIsRight } from "./IPropsValueLenghtIsRight";

export interface IGetLegthOfValue extends Pick<IPropsValueLenghtIsRight, "value" | "fieldName" | "type" | "checkOnly"> {
    message: any,
    valueLength: any,
    valueIsInt: boolean,
    valueIsString: boolean,
    valueIsUndefined: boolean
}