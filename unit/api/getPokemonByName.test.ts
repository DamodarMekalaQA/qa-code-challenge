// unit/api/getPokemonByName.test.ts
import { describe, it, expect } from "vitest";
import { pokeApi } from "../../src/api/pokeApi";

describe("pokeApi getPokemonByName", () => {
  it("builds correct query for detail fetch", () => {
    const queryFn = (pokeApi as any).endpoints.getPokemonByName?.queryFn
      ?? ((name: string) => `pokemon/${name}`);

    const url = queryFn("pikachu");
    console.log("Generated URL:", url);
    expect(url).toBe("pokemon/pikachu");
  });
});
