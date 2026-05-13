import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchBar } from "./SearchBar";

describe("SearchBar", () => {
  it("renders a searchbox with the default placeholder", () => {
    render(<SearchBar />);
    const input = screen.getByRole("searchbox");
    expect(input).toHaveAttribute("placeholder", "게임명 검색");
  });

  it("uses a custom placeholder when provided", () => {
    render(<SearchBar placeholder="다른 검색어" />);
    expect(screen.getByRole("searchbox")).toHaveAttribute(
      "placeholder",
      "다른 검색어",
    );
  });

  it("calls onValueChange as the user types", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();
    render(<SearchBar onValueChange={onValueChange} />);
    await user.type(screen.getByRole("searchbox"), "abc");
    expect(onValueChange).toHaveBeenCalledTimes(3);
    expect(onValueChange).toHaveBeenLastCalledWith("abc");
  });

  it("submits via the search button click", async () => {
    const onSubmit = vi.fn();
    const user = userEvent.setup();
    render(<SearchBar defaultValue="hello" onSubmit={onSubmit} />);
    await user.click(screen.getByRole("button", { name: "검색" }));
    expect(onSubmit).toHaveBeenCalledWith("hello");
  });

  it("submits via Enter key inside the input", async () => {
    const onSubmit = vi.fn();
    const user = userEvent.setup();
    render(<SearchBar defaultValue="world" onSubmit={onSubmit} />);
    await user.type(screen.getByRole("searchbox"), "{Enter}");
    expect(onSubmit).toHaveBeenCalledWith("world");
  });

  it("renders form with role=search", () => {
    render(<SearchBar />);
    expect(screen.getByRole("search")).toBeInTheDocument();
  });

  it("disables input and button when disabled", () => {
    render(<SearchBar disabled defaultValue="x" />);
    expect(screen.getByRole("searchbox")).toBeDisabled();
    expect(screen.getByRole("button", { name: "검색" })).toBeDisabled();
  });

  it("does not call onSubmit when disabled", async () => {
    const onSubmit = vi.fn();
    const user = userEvent.setup();
    render(<SearchBar disabled defaultValue="x" onSubmit={onSubmit} />);
    const button = screen.getByRole("button", { name: "검색" });
    await user.click(button);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("supports controlled value", () => {
    render(<SearchBar value="controlled" onValueChange={() => {}} />);
    expect(screen.getByRole("searchbox")).toHaveValue("controlled");
  });

  it("merges custom className with internal classes", () => {
    render(<SearchBar className="my-extra" data-testid="sb" />);
    const form = screen.getByRole("search");
    expect(form.className).toContain("searchbar");
    expect(form.className).toContain("my-extra");
  });

  it("forwards ref to the input element", () => {
    let captured: HTMLInputElement | null = null;
    render(
      <SearchBar
        ref={(node) => {
          captured = node;
        }}
      />,
    );
    expect(captured).toBeInstanceOf(HTMLInputElement);
  });
});
