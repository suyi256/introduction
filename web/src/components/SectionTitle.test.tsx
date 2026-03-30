import { render, screen } from "@testing-library/react";
import { SectionTitle } from "@/components/SectionTitle";

describe("SectionTitle", () => {
  it("渲染标题和副标题", () => {
    render(<SectionTitle title="测试标题" subtitle="测试副标题" />);

    expect(screen.getByRole("heading", { name: "测试标题" })).toBeInTheDocument();
    expect(screen.getByText("测试副标题")).toBeInTheDocument();
  });

  it("没有副标题时只渲染标题", () => {
    render(<SectionTitle title="仅标题" />);

    expect(screen.getByRole("heading", { name: "仅标题" })).toBeInTheDocument();
    expect(screen.queryByText("测试副标题")).not.toBeInTheDocument();
  });
});
