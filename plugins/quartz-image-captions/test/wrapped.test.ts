import { it, expect, vi } from "vitest";
import { unified } from "unified";
import type { Element, Root } from "hast";
import { ImageCaptions } from "../src/transformer";
vi.mock("../src/styles/image-captions.scss", () => ({ default: "" }));

function render(wrapped: boolean, alt: string, mixed = false, src = "lotus.jpg") {
  const image: Element = {
    type: "element",
    tagName: "img",
    properties: { src: "lotus.jpg", alt, width: 300 },
    children: [],
  };
  const span: Element = {
    type: "element",
    tagName: "span",
    properties: { className: ["image-embed", "is-loaded"], src },
    children: [image],
  };
  const paragraph: Element = {
    type: "element",
    tagName: "p",
    properties: {},
    children: [wrapped ? span : image],
  };
  if (mixed) paragraph.children.push({ type: "text", value: "本文" });
  const root: Root = { type: "root", children: [paragraph] };
  const plugins = ImageCaptions({ captionRegex: "^([^|]+)" }).htmlPlugins!(undefined as never);
  unified().use(plugins).runSync(root);
  return root.children[0] as Element;
}

it("handles Quartz 5.6 image spans and preserves width and alignment", () => {
  const result = render(true, "蓮|center");
  expect(result.tagName).toBe("figure");
  expect(result.properties.className).toContain("image-captions-center");
  expect(result.children[0]).toMatchObject({
    tagName: "img",
    properties: { width: expect.anything() },
  });
  expect(result.children[1]).toMatchObject({ tagName: "figcaption", children: [{ value: "蓮" }] });
});
it("keeps bare images working", () => expect(render(false, "蓮").tagName).toBe("figure"));
it("preserves uncaptioned wrappers", () =>
  expect(render(true, "").children[0]).toMatchObject({ tagName: "span" }));
it("keeps inline images inside prose", () => expect(render(true, "蓮", true).tagName).toBe("p"));

it("does not caption OFM filename fallbacks", () =>
  expect(render(true, "lotus.jpg").tagName).toBe("p"));

it("keeps explicit Markdown image labels", () =>
  expect(render(true, "lotus.jpg", false, "/images/lotus.jpg").tagName).toBe("figure"));
