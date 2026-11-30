import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared"

export const githubUrl = "https://github.com/niekes/chart3dcn"

export function baseOptions(): BaseLayoutProps {
  return {
    nav: { title: "chart3d/cn" },
    githubUrl,
    links: [{ text: "Sponsor", url: "https://github.com/sponsors/niekes", external: true }],
  }
}
