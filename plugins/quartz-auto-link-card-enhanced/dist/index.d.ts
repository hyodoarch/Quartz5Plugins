import { QuartzTransformerPlugin } from '@quartz-community/types';
export { QuartzTransformerPlugin } from '@quartz-community/types';

interface AutoLinkCardEnhancedData {
    url: string;
    title: string;
    description?: string;
    host?: string;
    favicon?: string;
    image?: string;
}
type AutoLinkCardEnhancedParseResult = {
    ok: true;
    data: AutoLinkCardEnhancedData;
} | {
    ok: false;
    error: string;
};
/**
 * Convert an Obsidian attachment link into a path CrawlLinks can resolve.
 * Absolute HTTP(S) image URLs pass through unchanged.
 */
declare function normalizeAutoLinkCardEnhancedAsset(value: string | undefined): string | undefined;
declare function parseAutoLinkCardEnhancedYaml(source: string): AutoLinkCardEnhancedParseResult;
/**
 * Quartz v5 transformer for Auto Card Link Enhanced fenced code blocks.
 *
 * This plugin must run before syntax-highlighting. Its default order is 15;
 * CrawlLinks should remain later so relative Vault image paths are resolved.
 */
declare const AutoLinkCardEnhanced: QuartzTransformerPlugin;

export { AutoLinkCardEnhanced, type AutoLinkCardEnhancedData, type AutoLinkCardEnhancedParseResult, normalizeAutoLinkCardEnhancedAsset, parseAutoLinkCardEnhancedYaml };
