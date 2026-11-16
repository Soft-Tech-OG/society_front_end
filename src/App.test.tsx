import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  it("renders application", () => {
    render(<App />);

    expect(screen.getByText(/HMR/i)).toBeInTheDocument();
  });
});
