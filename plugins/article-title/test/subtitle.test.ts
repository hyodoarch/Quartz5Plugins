import { describe, expect, it } from "vitest"
import { toChildArray, type ComponentChildren, type VNode } from "preact"
import type { QuartzComponentProps } from "@quartz-community/types"
import makeTitle from "../src/components/ArticleTitle"

function elements(title?: string, subtitle?: string) {
  const props = { fileData: { frontmatter: { title, subtitle } } } as unknown as QuartzComponentProps
  const fragment = makeTitle()(props) as VNode<{ children: ComponentChildren }> | null
  return toChildArray(fragment?.props.children) as VNode[]
}

describe("article title", () => {
  it("renders subtitle below the title", () => {
    const [heading, caption] = elements("記事", "副題")
    expect(heading?.type).toBe("h1")
    expect(caption?.type).toBe("p")
    expect(caption?.props).toMatchObject({ class: "article-subtitle", children: "副題" })
  })
  it("leaves no empty caption", () => expect(elements("記事")).toHaveLength(1))
  it("requires a title", () => expect(elements(undefined, "副題")).toHaveLength(0))
})
