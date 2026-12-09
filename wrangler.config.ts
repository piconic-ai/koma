import { defineWranglerConfig } from "wrangler/experimental-config";

export default defineWranglerConfig({
	// Static assets (CSS, generated client JS, manifest) are served directly
	// by Workers Assets. The Worker script handles everything else.
	assetsDirectory: "./public",
	// Worker types come from @cloudflare/workers-types (see tsconfig.json).
	types: {
		generate: false,
	},
});
