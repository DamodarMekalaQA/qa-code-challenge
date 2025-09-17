import { describe, it, expect } from "vitest";
import { pokeApi } from "../../src/api/pokeApi";

describe("pokeApi endpoints", () => {
  it("builds next page query correctly", () => {
    const { query } = pokeApi.endpoints.getPokemonList;
    const url = query({ limit: 20, offset: 20 });

    expect(url).toBe("pokemon?limit=20&offset=20");
  });

  it("clamps negative offsets to 0", () => {
    const { query } = pokeApi.endpoints.getPokemonList;
    const url = query({ limit: 20, offset: -10 });

    // Before-fix: could return "offset=-10"
    // After-fix: should clamp to 0
    expect(url).toBe("pokemon?limit=20&offset=0");
  });
});
