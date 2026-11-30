import { test } from "node:test";
import assert from "node:assert/strict";
import { isProtectedImpersonationTarget } from "./impersonationPolicy.ts";
test("ADMIN cannot be impersonated", () => assert.equal(isProtectedImpersonationTarget("ADMIN"), true));
test("case and whitespace cannot bypass ADMIN protection", () => {
  for (const name of ["admin", "AdMiN", " ADMIN "]) assert.equal(isProtectedImpersonationTarget(name), true);
});
test("other player accounts remain eligible", () => assert.equal(isProtectedImpersonationTarget("administrator"), false));