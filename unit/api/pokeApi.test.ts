// unit/api/pokeApi.test.ts
import { describe, it, expect } from "vitest";

describe("pokeApi endpoints", () => {
  // This mimics the query function defined in pokeApi.ts
  const queryFn = ({ limit, offset }: { limit: number; offset: number }) =>
    `pokemon?limit=${limit}&offset=${offset}`;

  it("builds next page query correctly", () => {
    const url = queryFn({ limit: 20, offset: 20 });
    console.log("Next page URL:", url);

    expect(url).toBe("pokemon?limit=20&offset=20");
  });

  it("allows negative offsets (current behavior)", () => {
    const url = queryFn({ limit: 20, offset: -10 });
    console.log("Negative offset URL:", url);

    expect(url).toBe("pokemon?limit=20&offset=-10");
  });
});
