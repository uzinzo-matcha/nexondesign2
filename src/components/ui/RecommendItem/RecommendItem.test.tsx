import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "../Badge";
import { RecommendItem } from "./RecommendItem";

const SAMPLE_IMAGE = "https://example.com/sample.png";

describe("RecommendItem", () => {
  it("renders name and image", () => {
    render(
      <RecommendItem
        imageSrc={SAMPLE_IMAGE}
        imageAlt="썸네일"
        name="Game name"
      />,
    );
    expect(screen.getByText("Game name")).toBeInTheDocument();
    const img = screen.getByAltText("썸네일") as HTMLImageElement;
    expect(img.src).toBe(SAMPLE_IMAGE);
  });

  it("renders the badge slot when provided", () => {
    render(
      <RecommendItem
        imageSrc={SAMPLE_IMAGE}
        name="Game"
        badge={<Badge variant="pick">Pick</Badge>}
      />,
    );
    const badge = screen.getByText("Pick");
    expect(badge).toBeInTheDocument();
    expect(badge.className).toContain("badge--pick");
  });

  it("does not render the badge slot when omitted", () => {
    const { container } = render(
      <RecommendItem imageSrc={SAMPLE_IMAGE} name="Game" />,
    );
    expect(container.querySelector(".recommend-item__badge")).toBeNull();
  });

  it("defaults to the default status (no hover class)", () => {
    const { container } = render(
      <RecommendItem imageSrc={SAMPLE_IMAGE} name="Game" />,
    );
    const root = container.querySelector(".recommend-item") as HTMLElement;
    expect(root.className).not.toContain("recommend-item--hover");
  });

  it("applies the hover modifier when status='hover'", () => {
    const { container } = render(
      <RecommendItem imageSrc={SAMPLE_IMAGE} name="Game" status="hover" />,
    );
    const root = container.querySelector(".recommend-item") as HTMLElement;
    expect(root.className).toContain("recommend-item--hover");
  });

  it("merges custom className with internal classes", () => {
    const { container } = render(
      <RecommendItem imageSrc={SAMPLE_IMAGE} name="Game" className="my-card" />,
    );
    const root = container.querySelector(".recommend-item") as HTMLElement;
    expect(root.className).toContain("recommend-item");
    expect(root.className).toContain("my-card");
  });

  it("uses an empty alt by default for decorative images", () => {
    render(<RecommendItem imageSrc={SAMPLE_IMAGE} name="Game" />);
    const img = document.querySelector(
      ".recommend-item__image img",
    ) as HTMLImageElement;
    expect(img.alt).toBe("");
  });
});
