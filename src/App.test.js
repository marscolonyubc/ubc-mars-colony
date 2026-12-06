import { cleanup, render, screen } from "@testing-library/react";
import App from "./App";

test("renders the mobile homepage immediately without an animated canvas", () => {
  const originalMatchMedia = window.matchMedia;
  const originalIntersectionObserver = window.IntersectionObserver;
  window.IntersectionObserver = jest.fn(() => ({
    observe: jest.fn(),
    disconnect: jest.fn(),
  }));
  window.matchMedia = () => ({
    matches: false,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    addListener: jest.fn(),
    removeListener: jest.fn(),
  });

  try {
    const { container } = render(<App />);

    expect(screen.getByRole("heading", { name: "UBC MARS COLONY" })).toBeInTheDocument();
    expect(container.querySelector(".static-hero picture source")).toHaveAttribute("srcset");
    expect(container.querySelector("canvas")).toBeNull();
    expect(container.querySelector(".mySwiper")).toBeNull();
  } finally {
    cleanup();
    window.matchMedia = originalMatchMedia;
    window.IntersectionObserver = originalIntersectionObserver;
  }
});
