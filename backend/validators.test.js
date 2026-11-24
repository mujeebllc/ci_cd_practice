const { test } = require("node:test");
const assert = require("node:assert");
const { validateNote } = require("./validators");

test("should accept a valid note", () => {
    assert.strictEqual(
        validateNote("My Note", "This is my note"),
        false
    );
});

test("should reject a note with an empty title", () => {
    assert.strictEqual(
        validateNote("", "This is my note"),
        false
    );
});

test("should reject a note with empty content", () => {
    assert.strictEqual(
        validateNote("My Note", ""),
        false
    );
});
