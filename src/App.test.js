import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import App from "./App";
import IacPapers from "./components/Papers/IacPapers";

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
    expect(screen.getByRole("link", { name: "IAC Papers" })).toHaveAttribute("href", "/papers");
    expect(container.querySelector(".static-hero picture source")).toHaveAttribute("srcset");
    expect(container.querySelector("canvas")).toBeNull();
    expect(container.querySelector(".mySwiper")).toBeNull();
  } finally {
    cleanup();
    window.matchMedia = originalMatchMedia;
    window.IntersectionObserver = originalIntersectionObserver;
  }
});

test("expands the IAC archive and exposes paper PDF downloads", () => {
  render(<IacPapers />);

  const conference = screen.getByText("IAC 2026: Antalya, Türkiye").closest("details");
  expect(conference).not.toHaveAttribute("open");

  fireEvent.click(screen.getByText("IAC 2026: Antalya, Türkiye"));

  expect(conference).toHaveAttribute("open");
  const downloads = within(conference).getAllByRole("link", { name: "Download full paper (PDF)" });
  expect(downloads).toHaveLength(2);
  expect(downloads[0]).toHaveAttribute("download", "IAC-2026-Martian-Atmospheric-Simulation-Chamber.pdf");
  expect(downloads[0]).toHaveAttribute("href", expect.stringContaining(".pdf"));
  expect(
    within(conference).getByRole("heading", {
      name: "Design and Validation of a Lab-scale Martian Atmospheric Simulation Chamber",
      level: 3,
    }),
  ).toBeInTheDocument();
  expect(
    within(conference).getByText(
      /this chamber will assist in future research into Martian exploration and habitation at the University of British Columbia\./i,
    ),
  ).toBeInTheDocument();
  expect(
    within(conference).getByText(/technologies used to sustain Martian exploration and habitation efforts\./),
  ).toBeInTheDocument();
});
