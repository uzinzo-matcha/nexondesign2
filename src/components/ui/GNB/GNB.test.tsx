import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { GNB } from "./GNB";

describe("GNB", () => {
  it("renders logo, menu label, signup, and login button", () => {
    render(<GNB />);
    expect(screen.getByAltText("NEXON")).toBeInTheDocument();
    expect(screen.getByText("메뉴")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "회원가입" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "로그인" })).toBeInTheDocument();
  });

  it("fires each callback when the corresponding control is clicked", async () => {
    const user = userEvent.setup();
    const handlers = {
      onMenuClick: vi.fn(),
      onCardClick: vi.fn(),
      onLocationClick: vi.fn(),
      onSignUpClick: vi.fn(),
      onLoginClick: vi.fn(),
    };

    render(<GNB {...handlers} />);

    await user.click(screen.getByRole("button", { name: "메뉴 열기" }));
    await user.click(screen.getByRole("button", { name: "결제 수단" }));
    await user.click(screen.getByRole("button", { name: "위치 설정" }));
    await user.click(screen.getByRole("button", { name: "회원가입" }));
    await user.click(screen.getByRole("button", { name: "로그인" }));

    expect(handlers.onMenuClick).toHaveBeenCalledTimes(1);
    expect(handlers.onCardClick).toHaveBeenCalledTimes(1);
    expect(handlers.onLocationClick).toHaveBeenCalledTimes(1);
    expect(handlers.onSignUpClick).toHaveBeenCalledTimes(1);
    expect(handlers.onLoginClick).toHaveBeenCalledTimes(1);
  });
});
