"use server"

import { sanityFetch } from "sanity/lib/live"
import * as z from "zod"

import { hubArticlesQuery, hubArticlesSearchQuery } from "./queries"

type PostList = NonNullable<
	Awaited<ReturnType<typeof sanityFetch<typeof hubArticlesQuery>>>["data"]
>

// server actions are public endpoints, so the arguments can be anything
const searchSchema = z.object({
	query: z.string().transform((value) => value.trim().slice(0, 100).trim()),
	hubSlug: z.string().max(500),
	nestedHubPrefixes: z.array(z.string().max(500)).max(200),
})

export async function searchPosts(
	rawQuery: string,
	rawHubSlug: string,
	rawNestedHubPrefixes: string[],
): Promise<PostList> {
	const input = searchSchema.safeParse({
		query: rawQuery,
		hubSlug: rawHubSlug,
		nestedHubPrefixes: rawNestedHubPrefixes,
	})
	if (!input.success) {
		console.error("Blog search rejected invalid input", input.error.issues)
		return []
	}
	const { query, hubSlug, nestedHubPrefixes } = input.data

	if (!query) {
		const { data } = await sanityFetch({
			query: hubArticlesQuery,
			params: { hubSlug, nestedHubPrefixes },
		})
		return data ?? []
	}
	// Append * to each term for prefix matching (e.g. "Uta" matches "Utah")
	const wildcardQuery = query
		.split(/\s+/)
		.map((term) => `${term}*`)
		.join(" ")
	// groq-js cannot infer params from match expressions — plain string query, params typed freely
	const { data } = await sanityFetch({
		query: hubArticlesSearchQuery,
		params: { searchQuery: wildcardQuery, hubSlug, nestedHubPrefixes },
	})
	return (data ?? []) as PostList
}
