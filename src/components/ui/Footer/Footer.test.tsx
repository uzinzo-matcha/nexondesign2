import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Footer } from "./Footer";

describe("Footer", () => {
  it("renders default primary and secondary links", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "이용약관" })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "전체서비스" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "회사소개" })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "넥슨에센셜" }),
    ).toBeInTheDocument();
  });

  it("renders company info and copyright", () => {
    render(<Footer />);
    expect(screen.getByText(/㈜넥슨코리아/)).toBeInTheDocument();
    expect(
      screen.getByText(/사업자등록번호 : 220-87-17483호/),
    ).toBeInTheDocument();
    expect(
      screen.getByText("© NEXON Korea Corporation All Rights Reserved."),
    ).toBeInTheDocument();
  });

  it("calls onLinkClick with the corresponding key", async () => {
    const user = userEvent.setup();
    const onLinkClick = vi.fn();
    render(<Footer onLinkClick={onLinkClick} />);

    await user.click(screen.getByRole("link", { name: "이용약관" }));
    expect(onLinkClick).toHaveBeenCalledWith("terms");

    await user.click(screen.getByRole("link", { name: "회사소개" }));
    expect(onLinkClick).toHaveBeenCalledWith("about");
  });

  it("supports custom link sets", () => {
    render(
      <Footer
        primaryLinks={[{ key: "x", label: "Custom" }]}
        secondaryLinks={[]}
        companyInfo={["A line"]}
        copyright="© 2026"
      />,
    );
    expect(screen.getByRole("link", { name: "Custom" })).toBeInTheDocument();
    expect(screen.getByText("A line")).toBeInTheDocument();
    expect(screen.getByText("© 2026")).toBeInTheDocument();
  });
});
