import { AutoLinkCardEnhanced, parseAutoLinkCardEnhancedYaml } from "../dist/index.js";

const parsed = parseAutoLinkCardEnhancedYaml(
  "url: https://example.com\ntitle: Distribution smoke test",
);
if (!parsed.ok) {
  throw new Error(`Built distribution could not parse cardlink YAML: ${parsed.error}`);
}

const plugin = AutoLinkCardEnhanced();
if (plugin.name !== "AutoLinkCardEnhanced" || typeof plugin.htmlPlugins !== "function") {
  throw new Error("Built distribution did not export a valid Quartz transformer");
}

console.log("dist smoke test passed");
