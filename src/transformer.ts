import type { Element, ElementContent, Root, RootContent } from "hast";
import type { PluggableList, Plugin } from "unified";
import type { VFile } from "vfile";
import { SKIP, visit } from "unist-util-visit";
import { parse } from "yaml";
import type { QuartzTransformerPlugin } from "@quartz-community/types";

import styles from "./styles/cardlink.scss";

export interface AutoLinkCardEnhancedData {
  url: string;
  title: string;
  description?: string;
  host?: string;
  favicon?: string;
  image?: string;
}

export type AutoLinkCardEnhancedParseResult =
  { ok: true; data: AutoLinkCardEnhancedData } | { ok: false; error: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(record: Record<string, unknown>, key: string): string | undefined {
  const value = record[key];
  if (typeof value !== "string") return undefined;

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Convert an Obsidian attachment link into a path CrawlLinks can resolve.
 * Absolute HTTP(S) image URLs pass through unchanged.
 */
export function normalizeAutoLinkCardEnhancedAsset(value: string | undefined): string | undefined {
  if (!value) return undefined;

  let source = value.trim();
  const wikilink = source.match(/^!?\[\[([\s\S]+)\]\]$/);
  if (wikilink) {
    source = (wikilink[1]?.split("|", 1)[0] ?? "").trim();
  }

  if (!source) return undefined;
  if (isHttpUrl(source)) return source;

  // Reject protocol-relative URLs and non-web schemes such as javascript:,
  // data:, file:, and obsidian:. Relative Vault paths are allowed.
  if (source.startsWith("//") || /^[a-zA-Z][a-zA-Z\d+.-]*:/.test(source)) {
    return undefined;
  }

  return source.replace(/\\/g, "/");
}

export function parseAutoLinkCardEnhancedYaml(source: string): AutoLinkCardEnhancedParseResult {
  let parsed: unknown;

  try {
    parsed = parse(source, {
      schema: "failsafe",
      uniqueKeys: true,
      maxAliasCount: 0,
    });
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Invalid YAML",
    };
  }

  if (!isRecord(parsed)) {
    return { ok: false, error: "cardlink must contain a YAML mapping" };
  }

  const url = readString(parsed, "url");
  const title = readString(parsed, "title");

  if (!url || !title) {
    return { ok: false, error: "cardlink requires non-empty url and title fields" };
  }

  if (!isHttpUrl(url)) {
    return { ok: false, error: "cardlink url must use http or https" };
  }

  const description = readString(parsed, "description");
  const host = readString(parsed, "host");
  const favicon = normalizeAutoLinkCardEnhancedAsset(readString(parsed, "favicon"));
  const image = normalizeAutoLinkCardEnhancedAsset(readString(parsed, "image"));

  return {
    ok: true,
    data: {
      url,
      title,
      ...(description ? { description } : {}),
      ...(host ? { host } : {}),
      ...(favicon ? { favicon } : {}),
      ...(image ? { image } : {}),
    },
  };
}

function classes(element: Element): string[] {
  const className: unknown = element.properties.className;
  if (Array.isArray(className)) return className.map(String);
  if (typeof className === "string") return className.split(/\s+/);
  return [];
}

function textContent(node: RootContent): string {
  if (node.type === "text") return node.value;
  if (node.type === "element") return node.children.map(textContent).join("");
  return "";
}

function cardLinkSource(element: Element): string | undefined {
  if (element.tagName !== "pre") return undefined;

  const meaningfulChildren = element.children.filter(
    (child) => child.type !== "text" || child.value.trim() !== "",
  );
  if (meaningfulChildren.length !== 1) return undefined;

  const code = meaningfulChildren[0];
  if (code?.type !== "element" || code.tagName !== "code") return undefined;
  if (!classes(code).includes("language-cardlink")) return undefined;

  return code.children.map(textContent).join("").replace(/\n$/, "");
}

function span(className: string, children: ElementContent[]): Element {
  return {
    type: "element",
    tagName: "span",
    properties: { className: [className] },
    children,
  };
}

function textSpan(className: string, value: string): Element {
  return span(className, [{ type: "text", value }]);
}

function image(className: string, src: string, lazy = true): Element {
  return {
    type: "element",
    tagName: "img",
    properties: {
      className: [className],
      src,
      alt: "",
      ...(lazy ? { loading: "lazy", decoding: "async" } : {}),
    },
    children: [],
  };
}

function createAutoLinkCardEnhanced(data: AutoLinkCardEnhancedData): Element {
  const contentChildren: ElementContent[] = [
    textSpan("quartz-auto-link-card-enhanced__title", data.title),
  ];

  if (data.description) {
    contentChildren.push(textSpan("quartz-auto-link-card-enhanced__description", data.description));
  }

  const metaChildren: ElementContent[] = [];
  if (data.favicon) {
    metaChildren.push(image("quartz-auto-link-card-enhanced__favicon", data.favicon, false));
  }
  if (data.host) {
    metaChildren.push(textSpan("quartz-auto-link-card-enhanced__host", data.host));
  }
  if (metaChildren.length > 0) {
    contentChildren.push(span("quartz-auto-link-card-enhanced__meta", metaChildren));
  }

  const cardChildren: ElementContent[] = [];
  if (data.image) {
    cardChildren.push(
      span("quartz-auto-link-card-enhanced__media", [
        image("quartz-auto-link-card-enhanced__image", data.image),
      ]),
    );
  }
  cardChildren.push(span("quartz-auto-link-card-enhanced__content", contentChildren));

  return {
    type: "element",
    tagName: "a",
    properties: {
      className: [
        "quartz-auto-link-card-enhanced",
        ...(data.image ? ["quartz-auto-link-card-enhanced--with-image"] : []),
      ],
      href: data.url,
    },
    children: cardChildren,
  };
}

export const rehypeAutoLinkCardEnhanced: Plugin<[], Root> = () => {
  return (tree: Root, file: VFile) => {
    visit(tree, "element", (node: Element, index, parent) => {
      const source = cardLinkSource(node);
      if (source === undefined) return;

      const result = parseAutoLinkCardEnhancedYaml(source);
      if (!result.ok) {
        file.message(
          `Invalid cardlink: ${result.error}`,
          node.position,
          "quartz-auto-link-card-enhanced",
        );
        return SKIP;
      }

      if (parent && index !== undefined) {
        parent.children[index] = createAutoLinkCardEnhanced(result.data);
      }

      return SKIP;
    });
  };
};

/**
 * Quartz v5 transformer for Auto Card Link Enhanced fenced code blocks.
 *
 * This plugin must run before syntax-highlighting. Its default order is 15;
 * CrawlLinks should remain later so relative Vault image paths are resolved.
 */
export const AutoLinkCardEnhanced: QuartzTransformerPlugin = () => ({
  name: "AutoLinkCardEnhanced",

  htmlPlugins(): PluggableList {
    return [rehypeAutoLinkCardEnhanced];
  },

  externalResources() {
    return {
      css: [
        {
          content: styles,
          inline: true,
        },
      ],
      js: [],
      additionalHead: [],
    };
  },
});
