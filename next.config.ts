import type { NextConfig } from "next"

import { withVanillaSplit } from "./library/vanilla/withVanillaSplit"

/**
 * other URLs editors open Studio on, e.g. "https://my-project.vercel.app" or a staging domain.
 * only needed when that URL differs from the site Studio previews and isn't a deploy URL below
 */
const extraStudioOrigins: string[] = []

/**
 * who may put the site in an iframe. Studio's Live Preview frames the site, and Studio is often
 * open on a different URL than the one it previews (branch alias, localhost). Sanity's dashboard
 * frames Studio in turn, and every ancestor has to be allowed.
 */
const vercelHosts = [
	process.env.VERCEL_URL,
	process.env.VERCEL_BRANCH_URL,
	process.env.VERCEL_PROJECT_PRODUCTION_URL,
]
const netlifyOrigins =
	process.env.NETLIFY === "true"
		? [process.env.URL, process.env.DEPLOY_URL, process.env.DEPLOY_PRIME_URL]
		: []
const frameAncestors = [
	"'self'",
	"http://localhost:*",
	"https://sanity.io",
	"https://*.sanity.io",
	...vercelHosts.filter(Boolean).map((host) => `https://${host}`),
	...netlifyOrigins.filter(Boolean),
	...(process.env.NEXT_PUBLIC_DEPLOY_URL ? [process.env.NEXT_PUBLIC_DEPLOY_URL] : []),
	...extraStudioOrigins,
].join(" ")

const securityHeaders = [
	{ key: "X-Content-Type-Options", value: "nosniff" },
	{ key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
]
// skipped in development so a deployed Studio can preview a local site
if (process.env.NODE_ENV !== "development")
	securityHeaders.push({
		key: "Content-Security-Policy",
		value: `frame-ancestors ${frameAncestors}`,
	})

const nextConfig: NextConfig = {
	poweredByHeader: false,

	headers: async () => [{ source: "/:path*", headers: securityHeaders }],

	redirects: async () => [{ source: "/home", destination: "/", permanent: false }],

	// type-aware linting checks this separately from next build
	typescript: { ignoreBuildErrors: true },

	images: {
		qualities: [90],
	},

	// enable react compiler, error when a file can't be compiled
	reactCompiler: { panicThreshold: "all_errors" },

	experimental: {
		// the vanilla split loader writes virtual files Turbopack doesn't track, so a restored
		// build cache serves stale styled exports ("Export X doesn't exist in target module")
		turbopackFileSystemCacheForBuild: false,
	},

	turbopack: {
		rules: {
			// importing inline SVGs as React components
			// SVGs not caught by this rule will be imported using next image (raster)
			"*.inline.svg": {
				loaders: [{ loader: "@svgr/webpack", options: { ssr: true } }],
				as: "*.js",
			},
		},
	},
}

export default withVanillaSplit(nextConfig)
