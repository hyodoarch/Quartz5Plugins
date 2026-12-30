# Changelog

## 0.2.1

- Support Obsidian image wrappers and bare images while keeping figure styling, sizing and embed metadata.
- Restore protected Markdown credits in inline images and prevent nested figures.
- Set the default order to 45. Update explicit `order: 35` entries in site configurations.
- Thanks to [SheathedBlade](https://github.com/SheathedBlade) for [the report](https://github.com/hyodoarch/quartz-image-captions/issues/1) and [the patch](https://github.com/hyodoarch/quartz-image-captions/pull/2).

## 0.2.0

- Added support for multiple captioned images in the same paragraph.
- Consecutive images without blank lines can now each be converted to `<figure>`.
- This allows multiple `left` or `right` images to sit side by side.
- Added support for Markdown links inside Obsidian-style image captions.
- Image-to-text wrapping behavior remains controlled by site CSS.


## 0.1.0

- Initial Quartz v5 transformer scaffold.
- Obsidian Image Captions-compatible caption notation.
- Width and left/center/right alignment handling.
- Filename placeholders `%`, `%.%`, and escaped `\%`.
- Inline Markdown in captions.
- `<<wikilink>>` caption syntax.
- Plugin-owned default CSS.
- Unit tests for caption parsing.
