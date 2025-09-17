import { describe, it, expect, vi } from "vitest";
import { baseQuery } from "../../src/api/baseQuery";

describe("baseQuery", () => {
  it("returns an error object when API call fails", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
      json: () => Promise.resolve({ message: "Not Found" }),
    });

    const result = await baseQuery({ url: "/pokemon/doesnotexist" });

    // Before-fix: may throw or return undefined
    // After-fix: should return structured error
    expect(result.error).toBeDefined();
    expect(result.error.status).toBe(404);
  });
});
