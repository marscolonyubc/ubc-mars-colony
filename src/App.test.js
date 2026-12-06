import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import App from "./App";
import TeamMembers from "./components/About Us/TeamMembers";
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
    expect(screen.getByRole("link", { name: "Papers" })).toHaveAttribute("href", "/papers");
    expect(container.querySelector(".static-hero picture source")).toHaveAttribute("srcset");
    expect(container.querySelector("canvas")).toBeNull();
    expect(container.querySelector(".mySwiper")).toBeNull();
  } finally {
    cleanup();
    window.matchMedia = originalMatchMedia;
    window.IntersectionObserver = originalIntersectionObserver;
  }
});

test("expands the papers archive and exposes paper PDF downloads", () => {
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

test("groups captains before the team leads", () => {
  cleanup();
  render(<TeamMembers />);

  const groups = screen.getAllByRole("region");
  expect(groups).toHaveLength(2);
  expect(within(groups[0]).getByRole("heading", { name: "Captains", level: 3 })).toBeInTheDocument();
  expect(within(groups[0]).getByRole("heading", { name: "Ibaad Abro", level: 3 })).toBeInTheDocument();
  expect(within(groups[0]).getByRole("heading", { name: "Ryza Rueda", level: 3 })).toBeInTheDocument();
  const teamLeads = groups[1];
  expect(within(teamLeads).getByRole("heading", { name: "Team leads", level: 3 })).toBeInTheDocument();

  const chemical = within(teamLeads).getByRole("heading", { name: "Chemical", level: 4 }).parentElement;
  expect(within(chemical).getByRole("heading", { name: "Clement Yeung", level: 3 })).toBeInTheDocument();
  expect(within(chemical).getByRole("heading", { name: "Gus Gracey", level: 3 })).toBeInTheDocument();

  const electrical = within(teamLeads).getByRole("heading", { name: "Electrical", level: 4 }).parentElement;
  expect(within(electrical).getByRole("heading", { name: "Cora Shao", level: 3 })).toBeInTheDocument();
  expect(within(electrical).getByRole("heading", { name: "Alan Cheng", level: 3 })).toBeInTheDocument();

  const mechanical = within(teamLeads).getByRole("heading", { name: "Mechanical", level: 4 }).parentElement;
  expect(within(mechanical).getByRole("heading", { name: "Amber Lee", level: 3 })).toBeInTheDocument();
  expect(within(mechanical).getByRole("heading", { name: "Kevin Wong", level: 3 })).toBeInTheDocument();

  const operations = within(teamLeads).getByRole("heading", { name: "Operations", level: 4 }).parentElement;
  expect(within(operations).getByRole("heading", { name: "Stephanie Qian", level: 3 })).toBeInTheDocument();
});
