import assert from "node:assert/strict";
import { test } from "node:test";
import { title } from "../src/title.js";

test("the site has a title", () => {
  assert.ok(title.length > 0);
});
