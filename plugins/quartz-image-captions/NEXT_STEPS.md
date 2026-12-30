# Update and verification checklist

1. Run `node scripts/check.mjs quartz-image-captions` from the Quartz5Plugins root. Check the changes to source, tests, package metadata, documentation and built files.
2. In a clean Quartz 5.6 site with this plugin already installed from Quartz5Plugins, run the commands below. Check the intended revision before applying the update.

   ```sh
   npx quartz plugin install quartz-image-captions --latest --dry-run
   npx quartz plugin install quartz-image-captions --latest
   git diff -- quartz.lock.json
   npx quartz build
   npx quartz build --offline --output offline-site
   ```

3. Test an artist credit with a Markdown link, both alone and in a sentence. Check the figure, link destination, width and alignment. No protected aliases should remain on the image or wrapper.
4. Check bare images, size-only embeds, mixed groups, grids and existing figures. Verify that images open and captions remain readable at phone and desktop widths.
5. Confirm the new lock in a fresh checkout. Keep the previous revision available for rollback.
