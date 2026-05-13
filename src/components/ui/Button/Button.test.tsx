import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

describe("Button", () => {
  it("renders children inside an accessible button", () => {
    render(<Button>Click me</Button>);
    expect(
      screen.getByRole("button", { name: "Click me" }),
    ).toBeInTheDocument();
  });

  it("defaults to primary variant and lg size", () => {
    render(<Button>Default</Button>);
    const button = screen.getByRole("button");
    expect(button.className).toContain("btn--primary");
    expect(button.className).toContain("btn--lg");
  });

  it("applies variant and size classes from props", () => {
    render(
      <Button variant="outline" size="sm">
        Outline
      </Button>,
    );
    const button = screen.getByRole("button");
    expect(button.className).toContain("btn--outline");
    expect(button.className).toContain("btn--sm");
  });

  it("invokes onClick when clicked", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Press</Button>);
    await user.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not fire onClick while disabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button onClick={onClick} disabled>
        Press
      </Button>,
    );
    await user.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("defaults the html button type to 'button'", () => {
    render(<Button>Type</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });

  it("merges custom className with internal classes", () => {
    render(<Button className="my-extra">x</Button>);
    const button = screen.getByRole("button");
    expect(button.className).toContain("btn");
    expect(button.className).toContain("my-extra");
  });
});
