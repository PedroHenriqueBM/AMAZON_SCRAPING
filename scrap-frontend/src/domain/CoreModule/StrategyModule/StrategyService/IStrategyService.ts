
import type { ICheckIfEmitError } from "./ICheckIfEmitError";
import type { IGetLegthOfValue } from "./IGetLengthOfValue";
import type { IPropsCheckIfTypeExists } from "./IPropsCheckIfTypeExists";
import type { IPropsIsType } from "./IPropsIsType";
import type { IPropsValueLenghtIsRight } from "./IPropsValueLenghtIsRight";






export interface IStrategyService {


    checkIfTypeExists(props: IPropsCheckIfTypeExists): boolean | void;
    isType(props: IPropsIsType): boolean | void;

    checkIfEmitError(props: ICheckIfEmitError): void;
    getValueLengthOfValue(props: IGetLegthOfValue): void;
    valueLengthIsRight(props: IPropsValueLenghtIsRight): boolean | void;

}
