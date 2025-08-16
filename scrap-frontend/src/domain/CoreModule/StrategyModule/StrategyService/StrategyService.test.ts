import { describe, test, expect } from 'bun:test'
import strategyService from "./index.ts";






describe("testing class strategyService", () => {

    describe("testing function isType checkIfTypeExists", () => {

        test("right case", () => {

            expect(() => {
                strategyService.checkIfTypeExists({ type: "string", value: "numero", fieldName: "bters" })
            })

        })

        test("wrong case", () => {

            expect(() => {
                strategyService.checkIfTypeExists({ type: "string", value: 2, fieldName: "bters" })
            })

        })


    });

    describe("testing function isType", () => {

        test("isType with any value, any type right and fieldname string with length greater than 1", () => {


            let tests: any[] = [
                [1, "number", "numeroTest"],
                ["pedro", "string", "nomr"],
                [null, "null", "nullvalor"],
            ];

            for (let i = 0; i < tests.length; i++) {
                let item = tests[i];

                expect(() => {
                    strategyService.isType({
                        value: item[0],
                        type: item[1],
                        fieldName: item[3]
                    })
                }).not.toThrowError()

            }






        });

        test("isType with any value, any type right and fieldname string with undefined fieldname", () => {

            expect(strategyService.isType({
                value: 1,
                type: "number",
            })).toBe(true)
            expect(strategyService.isType({
                value: -1,
                type: "number",
            })).toBe(true)
        });

        test("isType with value different of type and fieldname string with length greater than 1", () => {

            expect(() => {
                strategyService.isType({
                    value: 1,
                    type: "string",
                    fieldName: "numeroTest"
                })
            }).toThrowError("numeroTest should be string")

        });

        test("isType with any value, type non-existent and fieldname string with length greater than 1", () => {

            expect(() => {
                strategyService.isType({
                    value: 1,
                    type: "bacalhau" as any,
                    fieldName: "numeroTest"
                })
            }).toThrowError("Type is unknown for fieldname:numeroTest with value:1 and type:bacalhau")

        });

        test("isType with any value, any type right and fieldname different of string", () => {

            expect(() => {
                strategyService.isType({
                    value: 1,
                    type: "number",
                    fieldName: true as any
                })
            }).toThrowError("fieldname should be string")

        });

        test("isType with any value, any type right and fieldname string with length equal 0", () => {

            expect(() => {
                strategyService.isType({
                    value: 1,
                    type: "number",
                    fieldName: "" as any
                })
            }).toThrowError("fieldname is empty")

        });

    });

    describe("testing function isType checkIfTypeExists", () => {

        test("right case", () => {

            expect(() => {
                strategyService.checkIfTypeExists({ type: "string", value: "numero", fieldName: "bters" })
            }).not.toThrowError()

        })

        test("wrong case", () => {

            expect(() => {
                strategyService.checkIfTypeExists({ type: "marcao" as any, value: 2, fieldName: "bters" })
            }).toThrowError()

        })


    });

    describe("testing function checkIfEmitError", () => {


        test("right case", () => {

            let message;
            expect(() => {

                strategyService.checkIfEmitError({
                    fieldName: "test",
                    message: message,
                    messageDescription: "error de teste",
                    type: "integer",
                    value: 1,
                    checkOnly: true
                })
            }).toThrowError("error de teste")

            expect(() => {
                strategyService.checkIfEmitError({
                    fieldName: "test",
                    message: message,
                    messageDescription: "error de teste",
                    type: "integer",
                    value: 1,
                    checkOnly: false
                })
            }).not.toThrowError("error de teste")

        })




    });

    describe("testing function getValueLengthOfValue", () => {

        let message;
        let valueLength: any;

        let props: any = {
            fieldName: "string",
            message: message,
            type: "string",
            checkOnly: false,
            value: "",
            valueIsInt: false,
            valueIsString: true,
            valueIsUndefined: false,
            valueLength: valueLength
        }


        test("right case string", () => {



            strategyService.getValueLengthOfValue(props);
            expect(props.valueLength).toBe(0)

            props.value = "oii"

            strategyService.getValueLengthOfValue(props);
            expect(props.valueLength).toBe(3)

            props.value = "      "

            strategyService.getValueLengthOfValue(props);
            expect(props.valueLength).toBe(0)

        });

        test("right case integer", () => {

            let props: any = {
                fieldName: "string",
                message: message,
                type: "integer",
                checkOnly: false,
                value: 0,
                valueIsInt: true,
                valueIsString: false,
                valueIsUndefined: false,
                valueLength: valueLength
            }


            strategyService.getValueLengthOfValue(props);
            expect(props.valueLength).toBe(0)

            props.value = 1

            strategyService.getValueLengthOfValue(props);
            expect(props.valueLength).toBe(1)

            props.value = -1

            strategyService.getValueLengthOfValue(props);
            expect(props.valueLength).toBe(-1)

        });

        test("wrong case", () => {

            let props: any = {
                fieldName: "string",
                message: message,
                type: "integer",
                checkOnly: true,
                value: 0,
                valueIsInt: false,
                valueIsString: false,
                valueIsUndefined: false,
                valueLength: valueLength
            }



            expect(() => {
                strategyService.getValueLengthOfValue(props);
            }).toThrowError("Type is unknown for string:0 -> integer")


        });


    });

    describe("testing function valueLengthIsRight", () => {

        let optional = [true, false]

        test("case string", () => {


            optional.forEach((value) => {

                expect(() => {

                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "string",
                        value: "",
                        checkOnly: true,
                        max: 0,
                        min: 0,
                        optional: value
                    })

                }).toThrowError("min of test  is smaller than 1")

                expect(() => {

                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "string",
                        value: "",
                        checkOnly: true,
                        max: 2,
                        min: 1,
                        optional: value
                    })

                }).toThrowError("test  is smaller than expected(1)")

                expect(() => {

                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "string",
                        value: "p",
                        checkOnly: true,
                        max: 1,
                        min: 2,
                        optional: value
                    })

                }).toThrowError("min (2) of test is larger than max(1)")

                expect(() => {

                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "string",
                        value: "p",
                        checkOnly: true,
                        max: 1,
                        min: 1,
                        optional: value
                    })

                }).not.toThrowError()

                expect(() => {

                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "string",
                        value: "pedr",
                        checkOnly: true,
                        max: 10,
                        min: 5,
                        optional: value
                    })

                }).toThrowError("test  is smaller than expected(5)")

                expect(() => {

                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "string",
                        value: "pedr0",
                        checkOnly: true,
                        max: 10,
                        min: 5,
                        optional: value
                    })

                }).not.toThrowError()

                expect(() => {

                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "string",
                        value: "pedr01",
                        checkOnly: true,
                        max: 10,
                        min: 5,
                        optional: value
                    })

                }).not.toThrowError()

                expect(() => {

                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "string",
                        value: "pedropedr",
                        checkOnly: true,
                        max: 10,
                        min: 5,
                        optional: value
                    })

                }).not.toThrowError()

                expect(() => {

                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "string",
                        value: "pedropedro",
                        checkOnly: true,
                        max: 10,
                        min: 5,
                        optional: value
                    })

                }).not.toThrowError()

                expect(() => {

                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "string",
                        value: "pedropedro1",
                        checkOnly: true,
                        max: 10,
                        min: 5,
                        optional: value
                    })

                }).toThrowError("test  is larger than expected(10)")



            })





        })

        test("case integer", () => {

            optional.forEach((value) => {

                expect(() => {
                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "integer",
                        value: 1,
                        checkOnly: true,
                        max: 10,
                        min: 2,
                        optional: value
                    })
                }).toThrow("test  is smaller than expected(2)")

                expect(() => {
                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "integer",
                        value: 2,
                        checkOnly: true,
                        max: 10,
                        min: 2,
                        optional: value
                    })
                }).not.toThrowError();

                expect(() => {
                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "integer",
                        value: 3,
                        checkOnly: true,
                        max: 10,
                        min: 2,
                        optional: value
                    })
                }).not.toThrowError();

                expect(() => {
                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "integer",
                        value: 9,
                        checkOnly: true,
                        max: 10,
                        min: 2,
                        optional: value
                    })
                }).not.toThrowError();

                expect(() => {
                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "integer",
                        value: 10,
                        checkOnly: true,
                        max: 10,
                        min: 2,
                        optional: value
                    })
                }).not.toThrowError();

                expect(() => {
                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "integer",
                        value: 11,
                        checkOnly: true,
                        max: 10,
                        min: 2,
                        optional: value
                    })
                }).toThrowError("test  is larger than expected(10)");

                expect(() => {
                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "integer",
                        value: 0,
                        checkOnly: true,
                        max: 2,
                        min: -4,
                        optional: value
                    })
                }).not.toThrowError();

                expect(() => {
                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "integer",
                        value: -1,
                        checkOnly: true,
                        max: 2,
                        min: -4,
                        optional: value
                    })
                }).not.toThrowError();

                expect(() => {
                    strategyService.valueLengthIsRight({
                        fieldName: "test",
                        type: "integer",
                        value: 11,
                        checkOnly: true,
                        max: 2,
                        min: 5,
                        optional: value
                    })
                }).toThrowError("min (5) of test is larger than max(2)");

            })


        })

        test("case undefined", () => {

            expect(() => {
                strategyService.valueLengthIsRight({
                    fieldName: "test",
                    type: "integer",
                    value: undefined,
                    checkOnly: true,
                    max: 2,
                    min: 1,
                    optional: false
                })
            }).toThrowError("test  isn't optional")

            expect(() => {
                strategyService.valueLengthIsRight({
                    fieldName: "test",
                    type: "integer",
                    value: undefined,
                    checkOnly: true,
                    max: 2,
                    min: 1,
                    optional: true
                })
            }).not.toThrowError()

        })

    });

})
