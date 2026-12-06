import { cleanup, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import App from "./App";

test("renders the mobile homepage immediately without an animated canvas", () => {
  const originalMatchMedia = window.matchMedia;
  const originalIntersectionObserver = window.IntersectionObserver;
  window.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  };
  window.matchMedia = () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
  });

  try {
    const { container } = render(<App />);

    expect(screen.getByRole("heading", { name: "UBC MARS COLONY", level: 1 })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "News" })).toBeNull();
    expect(container.querySelector(".static-hero picture source")).toHaveAttribute("srcset");
    expect(container.querySelector("canvas")).toBeNull();
    expect(container.querySelector(".mySwiper")).toBeNull();
  } finally {
    cleanup();
    window.matchMedia = originalMatchMedia;
    window.IntersectionObserver = originalIntersectionObserver;
  }
});
