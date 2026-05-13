import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SwiperPagenation } from "./SwiperPagenation";

describe("SwiperPagenation", () => {
  it("renders gameName and eventName text", () => {
    render(<SwiperPagenation gameName="game name" eventName="event name" />);
    expect(screen.getByText("game name")).toBeInTheDocument();
    expect(screen.getByText("event name")).toBeInTheDocument();
  });

  it("defaults to the default state class", () => {
    const { container } = render(
      <SwiperPagenation gameName="g" eventName="e" />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain("swiper-pagenation");
    expect(root.className).toContain("swiper-pagenation--default");
  });

  it("applies the active state class", () => {
    const { container } = render(
      <SwiperPagenation gameName="g" eventName="e" state="active" />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain("swiper-pagenation--active");
  });

  it("renders as a non-interactive div when onClick is not provided", () => {
    render(<SwiperPagenation gameName="g" eventName="e" />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders as a button and fires onClick when onClick is provided", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<SwiperPagenation gameName="g" eventName="e" onClick={onClick} />);
    const button = screen.getByRole("button");
    await user.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("reflects active state via aria-pressed on the button form", () => {
    render(
      <SwiperPagenation
        gameName="g"
        eventName="e"
        state="active"
        onClick={() => {}}
      />,
    );
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });

  it("reflects active state via aria-current on the div form", () => {
    const { container } = render(
      <SwiperPagenation gameName="g" eventName="e" state="active" />,
    );
    expect(container.firstElementChild).toHaveAttribute("aria-current", "true");
  });

  it("merges custom className", () => {
    const { container } = render(
      <SwiperPagenation gameName="g" eventName="e" className="my-extra" />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain("swiper-pagenation");
    expect(root.className).toContain("my-extra");
  });
});
