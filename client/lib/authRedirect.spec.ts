import { describe, expect, it } from "vitest";
import { getSafeReturnPath } from "./authRedirect";

const origin = "https://mxmxza5-8-22.vercel.app";

describe("getSafeReturnPath", () => {
  it("preserves safe in-app paths with query and hash", () => {
    expect(getSafeReturnPath("/events?eventId=123#tickets", origin)).toBe(
      "/events?eventId=123#tickets",
    );
  });

  it.each(["//attacker.example/path", "/\\attacker.example", "https://attacker.example/path", null])(
    "falls back for unsafe destinations: %s",
    (candidate) => {
      expect(getSafeReturnPath(candidate, origin)).toBe("/profile");
    },
  );
});
