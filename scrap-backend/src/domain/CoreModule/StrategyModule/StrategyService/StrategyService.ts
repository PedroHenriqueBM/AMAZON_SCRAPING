
import type { ICheckIfEmitError } from "./ICheckIfEmitError";
import type { IGetLegthOfValue } from "./IGetLengthOfValue";
import type { IPropsCheckIfTypeExists } from "./IPropsCheckIfTypeExists";
import type { IPropsIsType } from "./IPropsIsType";
import type { IPropsValueLenghtIsRight } from "./IPropsValueLenghtIsRight";
import type { IStrategyService } from "./IStrategyService";




export class StrategyService implements IStrategyService {

    checkIfTypeExists(props: IPropsCheckIfTypeExists): boolean | void {

        let condition = (typeof props.value === `${props.type}`) ||
            (typeof props.value === "object" && props.value === null && props.type === "null") ||
            (typeof props.value === "number" && Number.isInteger(props.value) && props.type === "integer");

        let types = [
            "undefined",
            "boolean",
            "number",
            "string",
            "symbol",
            "bigint",
            "object",
            "function",
            "integer",
            "null"
        ]

        if (!types.includes(props.type) && !condition) {
            throw new Error(`Type is unknown for fieldname:${props.fieldName} with value:${props.value} and type:${props.type}`)
        }

        return condition;
    }

    isType(props: IPropsIsType): boolean | void {


        let condition = this.checkIfTypeExists(props);

        if (props.fieldName === undefined) {
            return condition;

        } else if (typeof props.fieldName === "string") {

            if (props.fieldName.trim().length === 0) {
                throw new Error("fieldname is empty");
            }
            if (!condition) {
                throw new Error(`${props.fieldName} should be ${props.type}`);
            }

        } else {
            this.isType({
                fieldName: "fieldname",
                type: "string",
                value: props.fieldName
            })
        }
    }

    checkIfEmitError(props: ICheckIfEmitError): void {

        if (props.checkOnly) {
            throw new Error(props.messageDescription);
        } else {
            props.message = props.messageDescription;
        }
    }

    getValueLengthOfValue(props: IGetLegthOfValue): void {



        if (props.valueIsInt) {

            props.valueLength = props.value;

        } else if (props.valueIsString) {

            props.valueLength = props.value.trim().length;

        } else if (!props.valueIsUndefined) {

            this.checkIfEmitError({
                ...props,
                messageDescription: `Type is unknown for ${props.fieldName}:${props.value} -> ${props.type}`
            });

        }
    }

    valueLengthIsRight(props: IPropsValueLenghtIsRight): boolean | void {





        const valueIsInt = this.isType({ type: "integer", value: props.value, fieldName: undefined });
        const valueIsString = this.isType({ type: "string", value: props.value, fieldName: undefined })
        const valueIsUndefined = this.isType({ type: "undefined", value: props.value, fieldName: undefined })






        let properties = {
            ...props,
            valueLength: undefined,
            message: undefined,
            valueIsInt: valueIsInt || false,
            valueIsString: valueIsString || false,
            valueIsUndefined: valueIsUndefined || false
        }



        this.getValueLengthOfValue(properties)

        const valueLengthIsUndefined = this.isType({ type: "undefined", value: properties.valueLength, fieldName: undefined });


        if (!valueLengthIsUndefined) {





            const minIsInt = this.isType({ type: "integer", value: props.min, fieldName: undefined });
            const maxIsInt = this.isType({ type: "integer", value: props.max, fieldName: undefined });
            const maxIsUndefined = this.isType({ type: "undefined", value: props.max, fieldName: undefined });


            if (minIsInt) {

                const minIsSmallerThanOne = (props.min as number) < 1;

                if (minIsSmallerThanOne && valueIsString) {

                    this.checkIfEmitError({
                        ...properties,
                        messageDescription: `min of ${props.fieldName}  is smaller than 1`
                    })


                }

                if (maxIsInt) {

                    if ((props.max as number) < (props.min as number)) {

                        this.checkIfEmitError({
                            ...properties,
                            messageDescription: `min (${props.min}) of ${props.fieldName} is larger than max(${props.max})`
                        })

                    }

                    if ((properties.valueLength as any) > (props.max as number)) {

                        this.checkIfEmitError({
                            ...properties,
                            messageDescription: `${props.fieldName}(${properties.valueLength})  is larger than expected(${props.max})`
                        })

                    }

                } else if (!maxIsUndefined) {
                    this.checkIfEmitError({
                        ...properties,
                        messageDescription: `max should be integer or undefined`
                    })
                }


                const valueLengthIsSmallerThanMin = (properties.valueLength as any) < (props.min as number);

                if (valueLengthIsSmallerThanMin) {

                    this.checkIfEmitError({
                        ...properties,
                        messageDescription: `${props.fieldName}(${properties.valueLength})  is smaller than expected(${props.min})`
                    })

                }

            } else {

                this.checkIfEmitError({
                    ...properties,
                    messageDescription: `min of ${props.fieldName} isn't integer`
                })

            }





        } else if (!props.optional && valueLengthIsUndefined) {

            if (valueIsUndefined) {

                this.checkIfEmitError({
                    ...properties,
                    messageDescription: `${props.fieldName}  isn't optional`
                })

            } else {
                this.checkIfEmitError({
                    ...properties,
                    messageDescription: `min of ${props.fieldName}  is smaller than 1`
                })
            }

        }




    }


}
