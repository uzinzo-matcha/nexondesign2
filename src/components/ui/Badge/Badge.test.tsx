import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "./Badge";

describe("Badge", () => {
  it("renders children as label text", () => {
    render(<Badge>추천</Badge>);
    expect(screen.getByText("추천")).toBeInTheDocument();
  });

  it("defaults to the recommend variant", () => {
    render(<Badge>Default</Badge>);
    const badge = screen.getByText("Default");
    expect(badge.className).toContain("badge--recommend");
  });

  it("applies the pick variant class when requested", () => {
    render(<Badge variant="pick">Pick</Badge>);
    const badge = screen.getByText("Pick");
    expect(badge.className).toContain("badge--pick");
    expect(badge.className).not.toContain("badge--recommend");
  });

  it("applies the update variant class when requested", () => {
    render(<Badge variant="update">Update</Badge>);
    const badge = screen.getByText("Update");
    expect(badge.className).toContain("badge--update");
    expect(badge.className).not.toContain("badge--recommend");
    expect(badge.className).not.toContain("badge--pick");
  });

  it("merges custom className with internal classes", () => {
    render(<Badge className="my-extra">x</Badge>);
    const badge = screen.getByText("x");
    expect(badge.className).toContain("badge");
    expect(badge.className).toContain("my-extra");
  });

  it("forwards arbitrary HTML attributes to the span", () => {
    render(
      <Badge data-testid="meta-badge" aria-label="추천 라벨">
        추천
      </Badge>,
    );
    const badge = screen.getByTestId("meta-badge");
    expect(badge.tagName).toBe("SPAN");
    expect(badge).toHaveAttribute("aria-label", "추천 라벨");
  });
});
