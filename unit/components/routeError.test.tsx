import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import RouteError from "../../src/components/RouteError";

describe("RouteError component", () => {
  it("renders a fallback error message", () => {
    render(<RouteError />);
    expect(screen.getByText(/error/i)).toBeInTheDocument();
  });
});
