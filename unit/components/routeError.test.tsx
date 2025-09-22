/**
 * @vitest-environment jsdom
 */
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import * as matchers from "@testing-library/jest-dom/matchers";
import RouteError from "../../src/components/RouteError";

// 👇 Extend Vitest's expect with jest-dom matchers
expect.extend(matchers);

describe("RouteError component", () => {
  it("renders a fallback error message", () => {
    render(<RouteError />);
    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
  });
});
