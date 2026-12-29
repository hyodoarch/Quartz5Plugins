import type { Element, Root } from "hast";
import { toHtml } from "hast-util-to-html";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { VFile } from "vfile";
import { describe, expect, it } from "vitest";

import {
  normalizeAutoLinkCardEnhancedAsset,
  parseAutoLinkCardEnhancedYaml,
  rehypeAutoLinkCardEnhanced,
} from "../src/transformer";

async function transform(markdown: string): Promise<{ root: Root; messages: number }> {
  const processor = unified().use(remarkParse).use(remarkRehype).use(rehypeAutoLinkCardEnhanced);
  const file = new VFile({ value: markdown });
  const mdast = processor.parse(file);
  const root = (await processor.run(mdast, file)) as Root;
  return { root, messages: file.messages.length };
}

function elements(node: Root | Element, tagName?: string): Element[] {
  const found: Element[] = [];

  for (const child of node.children) {
    if (child.type !== "element") continue;
    if (!tagName || child.tagName === tagName) found.push(child);
    found.push(...elements(child, tagName));
  }

  return found;
}

function classList(element: Element): string[] {
  const value = element.properties.className;
  return Array.isArray(value) ? value.map(String) : [];
}

describe("parseAutoLinkCardEnhancedYaml", () => {
  it("parses required and optional fields", () => {
    const result = parseAutoLinkCardEnhancedYaml(`
url: https://example.com/article
title: "Page: title"
description: A description
host: example.com
favicon: https://example.com/favicon.ico
image: https://example.com/image.jpg
`);

    expect(result).toEqual({
      ok: true,
      data: {
        url: "https://example.com/article",
        title: "Page: title",
        description: "A description",
        host: "example.com",
        favicon: "https://example.com/favicon.ico",
        image: "https://example.com/image.jpg",
      },
    });
  });

  it("normalizes Obsidian attachment links", () => {
    expect(normalizeAutoLinkCardEnhancedAsset("[[assets/card image.jpg]]")).toBe(
      "assets/card image.jpg",
    );
    expect(normalizeAutoLinkCardEnhancedAsset("![[assets/card.jpg|preview]]")).toBe(
      "assets/card.jpg",
    );
  });

  it("rejects unsafe URLs and asset schemes", () => {
    expect(parseAutoLinkCardEnhancedYaml("url: javascript:alert(1)\ntitle: Unsafe").ok).toBe(false);
    expect(normalizeAutoLinkCardEnhancedAsset("data:image/svg+xml,test")).toBeUndefined();
    expect(normalizeAutoLinkCardEnhancedAsset("file:///tmp/image.png")).toBeUndefined();
  });
});

describe("rehypeAutoLinkCardEnhanced", () => {
  it("replaces a full cardlink block with a clickable card", async () => {
    const { root, messages } = await transform(`\`\`\`cardlink
url: https://example.com/article
title: "ページタイトル"
description: "ページの説明"
host: example.com
favicon: https://example.com/favicon.ico
image: https://example.com/image.jpg
\`\`\``);

    const anchors = elements(root, "a");
    expect(anchors).toHaveLength(1);
    expect(anchors[0]?.properties.href).toBe("https://example.com/article");
    expect(classList(anchors[0]!)).toContain("quartz-auto-link-card-enhanced--with-image");
    expect(elements(root, "pre")).toHaveLength(0);
    expect(elements(root, "img")).toHaveLength(2);
    expect(messages).toBe(0);
  });

  it("renders a minimal card without optional empty containers", async () => {
    const { root } = await transform(`\`\`\`cardlink
url: https://example.com
title: Minimal card
\`\`\``);

    const anchor = elements(root, "a")[0]!;
    expect(classList(anchor)).not.toContain("quartz-auto-link-card-enhanced--with-image");
    expect(elements(root, "img")).toHaveLength(0);
    expect(
      elements(root).some((element) =>
        classList(element).includes("quartz-auto-link-card-enhanced__meta"),
      ),
    ).toBe(false);
  });

  it("emits relative Vault image paths for CrawlLinks", async () => {
    const { root } = await transform(`\`\`\`cardlink
url: https://example.com
title: Local assets
favicon: "[[assets/favicon.png]]"
image: "[[assets/card image.jpg]]"
\`\`\``);

    const sources = elements(root, "img").map((element) => element.properties.src);
    expect(sources).toEqual(["assets/card image.jpg", "assets/favicon.png"]);
  });

  it("keeps invalid cardlinks visible and reports a warning", async () => {
    const { root, messages } = await transform(`\`\`\`cardlink
url: https://example.com
\`\`\``);

    expect(elements(root, "pre")).toHaveLength(1);
    expect(messages).toBe(1);
  });

  it("escapes YAML text through HAST text nodes", async () => {
    const { root } = await transform(`\`\`\`cardlink
url: https://example.com
title: "<img src=x onerror=alert(1)>"
\`\`\``);

    const html = toHtml(root);
    expect(html).toContain("&#x3C;img src=x onerror=alert(1)>");
    expect(elements(root, "img")).toHaveLength(0);
  });

  it("leaves other fenced code blocks unchanged", async () => {
    const { root } = await transform("```yaml\nurl: https://example.com\n```");
    expect(elements(root, "pre")).toHaveLength(1);
    expect(elements(root, "a")).toHaveLength(0);
  });
});
