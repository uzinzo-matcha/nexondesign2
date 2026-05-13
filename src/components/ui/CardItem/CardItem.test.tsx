import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { CardItem } from "./CardItem";

const SAMPLE_IMAGE = "https://example.com/sample.png";

describe("CardItem", () => {
  it("renders name, category and image", () => {
    render(
      <CardItem
        imageSrc={SAMPLE_IMAGE}
        imageAlt="썸네일"
        name="Game name"
        category="Action"
      />,
    );
    expect(screen.getByText("Game name")).toBeInTheDocument();
    expect(screen.getByText("Action")).toBeInTheDocument();
    const img = screen.getByAltText("썸네일") as HTMLImageElement;
    expect(img.src).toBe(SAMPLE_IMAGE);
  });

  it("does not render category when omitted", () => {
    const { container } = render(
      <CardItem imageSrc={SAMPLE_IMAGE} name="Game" />,
    );
    expect(container.querySelector(".card-item__category")).toBeNull();
  });

  it("defaults to vertical style", () => {
    const { container } = render(
      <CardItem imageSrc={SAMPLE_IMAGE} name="Game" />,
    );
    const root = container.querySelector(".card-item") as HTMLElement;
    expect(root.className).toContain("card-item--vertical");
    expect(root.className).not.toContain("card-item--horizontal");
  });

  it("applies horizontal modifier when style='horizontal'", () => {
    const { container } = render(
      <CardItem imageSrc={SAMPLE_IMAGE} name="Game" style="horizontal" />,
    );
    const root = container.querySelector(".card-item") as HTMLElement;
    expect(root.className).toContain("card-item--horizontal");
    expect(root.className).not.toContain("card-item--vertical");
  });

  it("renders the Update badge when updateBadge is true", () => {
    render(<CardItem imageSrc={SAMPLE_IMAGE} name="Game" updateBadge />);
    const badge = screen.getByText("Update");
    expect(badge).toBeInTheDocument();
    expect(badge.className).toContain("badge--update");
  });

  it("does not render the Update badge by default", () => {
    render(<CardItem imageSrc={SAMPLE_IMAGE} name="Game" />);
    expect(screen.queryByText("Update")).toBeNull();
  });

  it("renders desktop icon when devices includes 'desktop'", () => {
    render(
      <CardItem imageSrc={SAMPLE_IMAGE} name="Game" devices={["desktop"]} />,
    );
    expect(screen.getByLabelText("Desktop")).toBeInTheDocument();
    expect(screen.queryByLabelText("Mobile")).toBeNull();
  });

  it("renders mobile icon when devices includes 'mobile'", () => {
    render(
      <CardItem imageSrc={SAMPLE_IMAGE} name="Game" devices={["mobile"]} />,
    );
    expect(screen.getByLabelText("Mobile")).toBeInTheDocument();
    expect(screen.queryByLabelText("Desktop")).toBeNull();
  });

  it("renders both device icons when devices includes both", () => {
    render(
      <CardItem
        imageSrc={SAMPLE_IMAGE}
        name="Game"
        devices={["desktop", "mobile"]}
      />,
    );
    expect(screen.getByLabelText("Desktop")).toBeInTheDocument();
    expect(screen.getByLabelText("Mobile")).toBeInTheDocument();
  });

  it("renders no device icons by default", () => {
    const { container } = render(
      <CardItem imageSrc={SAMPLE_IMAGE} name="Game" />,
    );
    expect(container.querySelector(".card-item__devices")).toBeNull();
  });

  it("merges custom className with internal classes", () => {
    const { container } = render(
      <CardItem imageSrc={SAMPLE_IMAGE} name="Game" className="my-card" />,
    );
    const root = container.querySelector(".card-item") as HTMLElement;
    expect(root.className).toContain("card-item");
    expect(root.className).toContain("my-card");
  });

  it("uses an empty alt by default for decorative images", () => {
    render(<CardItem imageSrc={SAMPLE_IMAGE} name="Game" />);
    const img = document.querySelector(
      ".card-item__image img",
    ) as HTMLImageElement;
    expect(img.alt).toBe("");
  });
});
