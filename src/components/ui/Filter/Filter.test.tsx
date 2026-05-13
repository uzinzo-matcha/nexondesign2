import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Filter } from "./Filter";

describe("Filter", () => {
  it("renders the label", () => {
    render(<Filter label="액션" />);
    expect(screen.getByRole("button", { name: /액션/ })).toBeInTheDocument();
  });

  it("defaults to inactive state", () => {
    render(<Filter label="액션" />);
    const button = screen.getByRole("button", { name: /액션/ });
    expect(button.className).toContain("filter");
    expect(button.className).not.toContain("filter--active");
    expect(button).toHaveAttribute("aria-pressed", "false");
  });

  it("applies the active class and aria-pressed when active", () => {
    render(<Filter label="RPG" active />);
    const button = screen.getByRole("button", { name: /RPG/ });
    expect(button.className).toContain("filter--active");
    expect(button).toHaveAttribute("aria-pressed", "true");
  });

  it("defaults to type=button to avoid form submission", () => {
    render(<Filter label="FPS" />);
    expect(screen.getByRole("button", { name: /FPS/ })).toHaveAttribute(
      "type",
      "button",
    );
  });

  it("calls onClick when clicked", async () => {
    const handleClick = vi.fn();
    render(<Filter label="MMORPG" onClick={handleClick} />);
    await userEvent.click(screen.getByRole("button", { name: /MMORPG/ }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("merges custom className with internal classes", () => {
    render(<Filter label="x" className="my-extra" />);
    const button = screen.getByRole("button", { name: /x/ });
    expect(button.className).toContain("filter");
    expect(button.className).toContain("my-extra");
  });

  it("forwards arbitrary HTML attributes to the button", () => {
    render(<Filter label="A" data-testid="meta" aria-label="필터 A" />);
    const button = screen.getByTestId("meta");
    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveAttribute("aria-label", "필터 A");
  });
});
