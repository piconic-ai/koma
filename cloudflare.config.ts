import { defineConfig } from "cf/config";

export default defineConfig((ctx) => ({
	worker: {
		name: "koma",
		compatibilityDate: "2025-01-01",
		entrypoint: "server.tsx",
		workersDev: false,
		// previewUrls defaults to workersDev (false here), so it needs to be
		// opted back in explicitly — otherwise branch Previews
		// (<branch>-koma.<subdomain>.workers.dev) and version URLs never get a
		// *.workers.dev URL to view at all.
		previewUrls: true,
		// Custom domain — requires piconic.ai to be on Cloudflare DNS.
		// Cloudflare auto-provisions the CNAME and TLS certificate.
		domains: ["koma.piconic.ai"],
		// Every push to a branch other than `release` makes (or updates) that
		// branch's Preview via Cloudflare Workers Builds. Previews never become
		// the production deployment. Per-Preview logs and traces: Cloudflare
		// dashboard → koma Worker → Previews → <branch> → Observability.
		// Production keeps console.log/error and invocation logs in Workers
		// Logs so errors can be traced after the fact without a live tail.
		observability: ctx.isPreview
			? {
					enabled: true,
					logs: { enabled: true, invocationLogs: true },
					traces: { enabled: true, headSamplingRate: 1 },
				}
			: { enabled: true },
	},
}));
