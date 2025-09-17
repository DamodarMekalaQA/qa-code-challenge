import { describe, it, expect } from "vitest";
import { pokeApi } from "../../src/api/pokeApi";

describe("pokeApi getPokemonByName", () => {
  it("builds correct query for detail fetch", () => {
    // Call the "query" function directly from the endpoint definition
    const url = (pokeApi.endpoints.getPokemonByName as any).query("pikachu");

    expect(url).toBe("pokemon/pikachu");
  });
});
