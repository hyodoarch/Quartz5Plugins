import { QuartzTransformerPlugin } from '@quartz-community/types';
export { QuartzTransformerPlugin } from '@quartz-community/types';
import { ImageCaptionsOptions, ParsedImageCaption } from './types.js';
export { ImageCaptionAlignment } from './types.js';

/**
 * Quartz v5 transformer compatible with Obsidian Image Captions notation.
 *
 * Use order 45 after ObsidianFlavoredMarkdown (40) in Quartz 5.6, before
 * CrawlLinks (60). ObsidianFlavoredMarkdown first turns ![[...]] embeds into
 * image nodes; this plugin then wraps captioned images in figure/figcaption.
 */
declare const ImageCaptions: QuartzTransformerPlugin<Partial<ImageCaptionsOptions>>;

declare function parseImageCaption(rawAlt: string, src: string, currentWidth: string | undefined, currentHeight: string | undefined, options: ImageCaptionsOptions): ParsedImageCaption;
/**
 * Obsidian Image Captions uses <<Note>> because nested [[wikilinks]] collide
 * with the surrounding image embed. Quartz can resolve the resulting Markdown
 * link later via CrawlLinks.
 */
declare function captionWikilinksToMarkdown(value: string): string;

export { ImageCaptions, ImageCaptionsOptions, ParsedImageCaption, captionWikilinksToMarkdown, parseImageCaption };
