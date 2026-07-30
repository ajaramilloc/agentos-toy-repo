import { test } from "node:test";
import assert from "node:assert/strict";
import { capitalize, truncate, slugify, countWords } from "../src/stringUtils.js";

test("capitalize uppercases the first letter and keeps the rest intact", () => {
  assert.equal(capitalize("hello"), "Hello");
  assert.equal(capitalize("world"), "World");
});

test("truncate never returns a string longer than maxLength", () => {
  const result = truncate("Hello World", 8);
  assert.ok(result.length <= 8, `expected length <= 8, got ${result.length} ("${result}")`);
  assert.equal(result, "Hello...");
});

test("truncate returns the original string when it already fits", () => {
  assert.equal(truncate("Hi", 8), "Hi");
});

test("slugify has no leading or trailing hyphens", () => {
  assert.equal(slugify("  Hello World!  "), "hello-world");
});

test("slugify collapses punctuation into single hyphens", () => {
  assert.equal(slugify("foo---bar___baz"), "foo-bar-baz");
});

test("countWords counts whitespace-separated words", () => {
  assert.equal(countWords("  the quick brown fox  "), 4);
  assert.equal(countWords(""), 0);
});
