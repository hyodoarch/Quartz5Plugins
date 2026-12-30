# Source review fixes

## 0.2.1

[SheathedBlade’s contribution](https://github.com/hyodoarch/quartz-image-captions/pull/2) separates alias restoration from figure creation. The merged implementation also accepts the compact `span.image-embed` form used in the collection’s regression tests. It preserves embed metadata and avoids nested figures. See [the design](DESIGN_NOTES.md) and [verification steps](NEXT_STEPS.md).

## Earlier fixes

This revision was rebuilt against the current Quartz v5 community plugin template and current `obsidian-flavored-markdown` source.

Key fixes:

1. Added `types/globals.d.ts` so TypeScript/DTS generation understands `*.scss` imports. The official plugin template includes the same declaration pattern.
2. Changed figcaption children from HAST `RootContent[]` to `ElementContent[]`, which is the type required by an HAST `Element`.
3. Guarded the single child lookup under `noUncheckedIndexedAccess`, removing the possible `undefined` error.
4. Included the `types` directory in both TypeScript configs.
5. Removed the unused `@quartz-community/utils` dependency and used the published `@quartz-community/types@^0.3.0` package to avoid the source-only GitHub dependency resolution issue encountered during local build.
6. Kept Image Captions after ObsidianFlavoredMarkdown: Quartz's current OMF transformer parses image aliases into `alt`, `width`, and `height` HAST properties before this plugin runs.
