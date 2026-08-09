import type {
  QuartzComponent,
  QuartzComponentProps,
  QuartzComponentConstructor,
} from "@quartz-community/types"
import { classNames } from "../util/lang"

const ArticleTitle: QuartzComponent = ({
  fileData,
  displayClass,
}: QuartzComponentProps) => {
  const frontmatter = fileData.frontmatter as
    | {
        title?: string
        subtitle?: string
      }
    | undefined

  const title = frontmatter?.title
  const subtitle = frontmatter?.subtitle

  if (!title) {
    return null
  }

  return (
    <>
      <h1 class={classNames(displayClass, "article-title")}>
        {title}
      </h1>

      {subtitle && (
        <h3 class={classNames(displayClass, "article-subtitle")}>
          {subtitle}
        </h3>
      )}
    </>
  )
}

ArticleTitle.css = `
.article-title {
  margin: 2rem 0 0 0;
}
`

export default (() => ArticleTitle) satisfies QuartzComponentConstructor
