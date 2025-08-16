import type { enumValuesType } from "./EnumValuesType";

export interface IPropsValueLenghtIsRight {
    value: any,
    type: Extract<enumValuesType, "integer" | "string">,
    min?: number,
    fieldName: string,
    max?: number,
    checkOnly?: boolean
    optional?: boolean
}