import { compileTime } from "library/compile-time"

const testPagePrefixes = ["/visual-tests", "/sample-form", "/action-test"]

export function isTestPage(route: string) {
	return testPagePrefixes.some((prefix) => route === prefix || route.startsWith(`${prefix}/`))
}

/**
 * test pages are only served in development and on preview deploys. anything unrecognized counts
 * as production. read at build time because Netlify doesn't set CONTEXT at runtime
 */
export const testPagesEnabled = await compileTime(async () => {
	if (process.env.NODE_ENV === "development") return true
	if (process.env.VERCEL === "1") return process.env.VERCEL_ENV === "preview"
	if (process.env.NETLIFY === "true")
		return process.env.CONTEXT === "deploy-preview" || process.env.CONTEXT === "branch-deploy"
	return false
})
