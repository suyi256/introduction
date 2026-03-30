import { expect, test } from "@playwright/test";

test("首页与博客核心路径可访问", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "个人介绍" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "项目展示" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "访问统计" })).toBeVisible();

  await page.goto("/blog");
  await expect(page.getByRole("heading", { name: "博客" })).toBeVisible();
  await expect(page.getByText("从零搭建个人主页")).toBeVisible();
  await page.getByLabel("搜索文章（标题 / 摘要 / 标签）").fill("不存在关键词");
  await expect(page.getByText("未找到匹配文章，请尝试更换关键词。")).toBeVisible();
  await page.getByLabel("搜索文章（标题 / 摘要 / 标签）").fill("个人主页");
  await expect(page.getByText("从零搭建个人主页")).toBeVisible();

  await page.goto("/blog/getting-started");
  await expect(page.getByRole("heading", { name: "从零搭建个人主页" })).toBeVisible();
});
