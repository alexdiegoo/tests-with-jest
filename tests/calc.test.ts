import { add, mult } from "../src/calc"

describe("Test CALC - add", () => {
    it("should return 15 for add(10,5)", () => {
        expect(add(10, 5)).toBe(15)
    })
    it("should return 5 for add(2,3)", () => {
        expect(add(2,3)).toBe(5)
    })
})

describe("Test CALC - multiply", () => {
    it("should return 20 for mult(10,2)", () => {
        expect(mult(10,2)).toBe(20)
    })
})