import { describe, it, expect, vi } from "vitest";
import { baseQuery } from "../../src/api/baseQuery";

describe("baseQuery", () => {
  it("returns an error object when API call fails", async () => {
    const mockResponse = new Response(JSON.stringify({ message: "Not Found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });

    global.fetch = vi.fn().mockResolvedValue(mockResponse);

    const fakeApi: any = { getState: () => ({}), dispatch: vi.fn() };

    const result = await baseQuery(
      { url: "/pokemon/doesnotexist" },
      fakeApi,
      {}
    );

    console.log("Result:", result);

    expect(result.error).toBeDefined();
    expect(result.error.status).toBe(404);
  });
});
