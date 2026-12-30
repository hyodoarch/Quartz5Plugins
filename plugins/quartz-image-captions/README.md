# Quartz Image Captions

Quartz v5 transformer compatible with the notation used by the Obsidian community plugin **Image Captions**.

The plugin is designed to run **after** Quartz's `obsidian-flavored-markdown` transformer. Quartz first resolves the Obsidian image embed, then this plugin wraps captioned images in semantic `<figure>` / `<figcaption>` HTML.

## Supported notation

```md
![[image.jpg|This is a caption]]
![[image.jpg|This is a caption|405]]
![[image.jpg|This is a caption|left]]
![[image.jpg|This is a caption|center]]
![[image.jpg|This is a caption|right|405]]
```

Standard Markdown images are also supported:

```md
![This is a caption](image.jpg)
![This is a caption|405](image.jpg)
```

### Multiple images

Multiple captioned images can be written consecutively without blank lines:

```md
![[image1.jpg|Caption 1|left|280]]
![[image2.jpg|Caption 2|left|280]]
```

Each image is converted to its own `<figure>`, allowing multiple floated images to sit side by side when space permits.

### Caption Markdown

Inline Markdown is rendered inside the caption:

```md
![[image.jpg|This has **bold text** and [a link](https://example.com)]]
```

Caption wikilinks use the Image Captions-compatible angle-bracket notation:

```md
![[image.jpg|See <<Related Note>>]]
![[image.jpg|See <<Related Note|this note>>]]
```

They are converted to internal Markdown links so Quartz's later link-resolution transformer can resolve them.

### Filename placeholders

```md
![[image.jpg|%]]    # image
![[image.jpg|%.%]]  # image.jpg
![[image.jpg|\%]]   # literal %
```

## Alignment semantics

`left`, `center`, and `right` match the original Image Captions behaviour:

- `left`: float the whole figure left
- `right`: float the whole figure right
- `center`: center the whole figure
- caption text itself is centered by default

Because left/right use floats, following text can wrap beside the figure. Multiple narrow floated figures can also sit side by side when space allows.

## Caption regex

The Obsidian plugin defaults to an empty regex. This Quartz plugin does the same.

If you use `|left`, `|center`, or `|right` and want those tokens removed from the displayed caption, configure the same regex you are using in Obsidian:

```yaml
captionRegex: "^([^|]+)"
```

## Installation in Quartz 5.6

Replace any previous entry for this plugin in `quartz.config.yaml` and retain your options. Change explicit `order: 35` settings to `45`. The transformer runs after GitHub Flavored Markdown (30) and Obsidian Flavored Markdown (40), before link resolution (60).

```yaml
plugins:
  - source:
      repo: github:hyodoarch/Quartz5Plugins
      subdir: plugins/quartz-image-captions
      name: quartz-image-captions
    enabled: true
    order: 45
    options:
      captionRegex: "^([^|]+)"
```

Preview changes in a clean site checkout. Check for removals before applying the plan.

```sh
npx quartz plugin install --from-config --dry-run
npx quartz plugin install --from-config
npx quartz build
```

Save the configuration and `quartz.lock.json` together. On another machine, run `npx quartz plugin install` to reproduce the pinned version. For an existing installation from this subdirectory, see [the update checklist](NEXT_STEPS.md).

## Development

From the Quartz5Plugins root, run `node scripts/check.mjs quartz-image-captions`. Include the generated `dist/` in the plugin change. See [design notes](DESIGN_NOTES.md) and [implementation notes](REVIEW_FIXES.md).

## Generated HTML

A captioned image becomes approximately:

```html
<figure class="image-captions-figure image-captions-right">
  <img src="..." alt="This is a caption|right" width="405" />
  <figcaption class="image-captions-caption">This is a caption</figcaption>
</figure>
```

## Compatibility / scope

v0.2.x supports standalone captioned images, multiple consecutive captioned images in the same paragraph, and Markdown links inside captions.

Existing captionless embeds such as `![[image.jpg]]` and `![[image.jpg|405]]` are left as normal images.

The transformer accepts bare images and single-image Obsidian embeds. It keeps embed classes and data attributes on the figure. Images mixed with prose stay inline, with protected Markdown aliases restored in their alt text. Mixed groups of captioned and captionless images stay in their paragraph. Existing figures are not wrapped again.

Text wrapping around floated images is intentionally left to the site's CSS.

## License

MIT
