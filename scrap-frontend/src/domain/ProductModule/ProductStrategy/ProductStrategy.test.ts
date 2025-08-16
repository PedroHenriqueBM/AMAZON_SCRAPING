
import { describe, expect, test } from 'bun:test'
import productStrategy from '.'

describe("testing productStrategy", () => {

    describe("testing function checkTitle", () => {

        test("it is a string and has at least 1 size", () => {

            expect(() => {
                productStrategy.checkTitle("p")
            }).not.toThrowError()
            expect(() => {
                productStrategy.checkTitle("pi")
            }).not.toThrowError()

        })

        test("it isn't string", () => {

            expect(() => {
                productStrategy.checkTitle(undefined as any)
            }).toThrowError()

        })

        test("it's a string and don't has at least 1 size", () => {

            expect(() => {
                productStrategy.checkTitle("")
            }).toThrowError()

        })

    })

    describe("testing function checkRating", () => {
        test("it's a string between 0 until infinite", () => {
            expect(() => {
                productStrategy.checkRating("0,123");
            }).toThrowError()
            expect(() => {
                productStrategy.checkRating("0");
            }).not.toThrowError()

            expect(() => {
                productStrategy.checkRating("0,5");
            }).not.toThrowError()
        })

        test("it isn't a string", () => {
            expect(() => {
                productStrategy.checkRating(true);
            }).toThrowError()

        })

    })

    describe("testing function urlImage", () => {

        test("it is a string and has at least 1 size", () => {

            expect(() => {
                productStrategy.checkImageURL("p")
            }).not.toThrowError()
            expect(() => {
                productStrategy.checkImageURL("pi")
            }).not.toThrowError()

        })

        test("it isn't string", () => {

            expect(() => {
                productStrategy.checkImageURL(undefined as any)
            }).toThrowError()

        })

        test("it's a string and don't has at least 1 size", () => {

            expect(() => {
                productStrategy.checkImageURL("")
            }).toThrowError()

        })



    })

})
