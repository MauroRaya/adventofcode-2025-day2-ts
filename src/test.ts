import test from "node:test";
import assert from "assert";

import { isIdInvalid } from "./isIdInvalid.js";
import { getStartAndEndFromRange } from "./getStartAndEndFromRange.js";

import type { Range } from "./Range.ts";


test("getStartAndEndFromRange_When1-5_ExpectInclusiveObject{ start: 1, end: 5 }", () => {
    const range: Range = getStartAndEndFromRange("1-5");
    assert.deepEqual(range, { start: 1, end: 5 });
});


test("isIdInvalid_When9_ExpectFalse", () => {
    const isInvalid = isIdInvalid(9);
    assert.equal(false, isInvalid);
});

test("isIdInvalid_When10_ExpectFalse", () => {
    const isInvalid = isIdInvalid(10);
    assert.equal(false, isInvalid);
});

test("isIdInvalid_When11_ExpectTrue", () => {
    const isInvalid = isIdInvalid(11);
    assert.equal(true, isInvalid);
});

test("isIdInvalid_When98_ExpectFalse", () => {
    const isInvalid = isIdInvalid(98);
    assert.equal(false, isInvalid);
});

test("isIdInvalid_When99_ExpectTrue", () => {
    const isInvalid = isIdInvalid(99);
    assert.equal(true, isInvalid);
});

test("isIdInvalid_When111_ExpectFalse", () => {
    const isInvalid = isIdInvalid(111);
    assert.equal(false, isInvalid);
});

test("isIdInvalid_When1010_ExpectTrue", () => {
    const isInvalid = isIdInvalid(1010);
    assert.equal(true, isInvalid);
});

test("isIdInvalid_When1188511885_ExpectTrue", () => {
    const isInvalid = isIdInvalid(1188511885);
    assert.equal(true, isInvalid);
});