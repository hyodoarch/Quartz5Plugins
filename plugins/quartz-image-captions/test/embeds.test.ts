import type { Element, ElementContent, Root } from "hast";
import { unified } from "unified";
import { expect, it, vi } from "vitest";
import { ImageCaptions } from "../src/transformer";
import { protectCaptionMarkdownAliases } from "../src/protect";

vi.mock("../src/styles/image-captions.scss", () => ({ default: "" }));

const credit = "出典 [Artist](https://example.com)|right|350";
const marker = protectCaptionMarkdownAliases(`![[red.jpg|${credit}]]`).slice(
  "![[red.jpg|".length,
  -2,
);

function el(
  tagName: string,
  children: ElementContent[],
  properties: Element["properties"] = {},
): Element {
  return { type: "element", tagName, properties, children };
}

function embed(alt = marker) {
  const img = el("img", [], { src: "/red.jpg", alt });
  return el("span", [img], {
    className: ["internal-embed", "media-embed", "image-embed", "is-loaded"],
    src: "red.jpg",
    alt,
    dataId: "image-1",
  });
}

function render(node: Element) {
  const root: Root = { type: "root", children: [node] };
  const plugins = ImageCaptions({ captionRegex: "^([^|]+)" }).htmlPlugins!(undefined as never);
  unified().use(plugins).runSync(root);
  return root.children as Element[];
}

it("renders a protected artist link, size, metadata and alignment on a standalone embed", () => {
  expect(marker).toMatch(/^__QIC_CAPTION_/);
  const [figure] = render(el("p", [embed()]));
  expect(figure?.tagName).toBe("figure");
  expect(figure?.properties).toMatchObject({ dataId: "image-1", width: "350" });
  expect(figure?.properties.className).toEqual(
    expect.arrayContaining(["image-embed", "image-captions-right"]),
  );
  expect(figure?.children[0]).toMatchObject({
    tagName: "img",
    properties: { width: "350", alt: credit.slice(0, -4) },
  });
  expect(figure?.children[1]).toMatchObject({
    tagName: "figcaption",
    children: [{ value: "出典 " }, { tagName: "a", properties: { href: "https://example.com" } }],
  });
  expect(JSON.stringify(figure)).not.toContain("__QIC_CAPTION_");
});

it("restores both inline aliases without introducing a block", () => {
  const [p] = render(el("p", [{ type: "text", value: "本文" }, embed()]));
  expect(p).toMatchObject({
    tagName: "p",
    children: [
      { value: "本文" },
      {
        tagName: "span",
        properties: { alt: credit },
        children: [{ tagName: "img", properties: { alt: credit } }],
      },
    ],
  });
});

it("leaves mixed caption and size-only groups intact", () => {
  const plain = embed("red.jpg");
  plain.properties.width = 140;
  const [p] = render(el("p", [embed(), el("br", []), plain]));
  expect(p?.tagName).toBe("p");
  expect(p?.children[0]).toMatchObject({ tagName: "span", properties: { alt: credit } });
  expect(p?.children[2]).toMatchObject({ tagName: "span", properties: { width: 140 } });
  expect(JSON.stringify(p)).not.toContain("__QIC_CAPTION_");
});

it("accepts consecutive bare and wrapped images", () => {
  const bare = el("img", [], { src: "blue.jpg", alt: "blue" });
  const figures = render(el("p", [bare, el("br", []), embed("red")]));
  expect(figures.map((e) => e.tagName)).toEqual(["figure", "figure"]);
});

it("promotes a root embed and uses wrapper dimensions", () => {
  const span = embed("red");
  span.properties.width = 320;
  span.properties.height = 200;
  const [figure] = render(span);
  expect(figure).toMatchObject({
    tagName: "figure",
    children: [
      { tagName: "img", properties: { width: "320", height: "200" } },
      { tagName: "figcaption" },
    ],
  });
});

it.each(["a", "h2", "span", "figure", "figcaption"])("avoids wrapping images inside %s", (tag) => {
  const [node] = render(el(tag, [el("img", [], { alt: marker, src: "red.jpg" })]));
  expect(node?.children[0]).toMatchObject({ tagName: "img", properties: { alt: credit } });
});

it("does not reinterpret an arbitrary span or a multi-image embed", () => {
  const other = el("span", [el("img", [], { alt: "red" })], { className: ["other"] });
  const group = embed("red");
  group.children.push(el("img", [], { alt: "blue" }));
  for (const node of [other, group]) expect(render(el("p", [node]))[0]?.tagName).toBe("p");
});
