import { createVar } from "@vanilla-extract/css"
import { colors, rawColors } from "app/styles/colors.css"
import textStyles from "app/styles/text"
import { css, f, styled } from "library/styled"

import { catalogLine } from "./catalogStyles"
import CollapsibleGroup from "./CollapsibleGroup"

/**
 * Colors are grouped by name:
 * - a numbered scale groups by its stem (`light100` … `light700` → "light"), sorted by number
 * - otherwise by the first camelCase word (`surfaceLight`, `surfaceDark` → "surface")
 * Colors that end up alone are collected into "Other".
 */
function parseName(name: string) {
	const scale = /^(.+?)[-_]?(\d+)$/.exec(name)
	if (scale?.[1] && scale[2]) return { group: scale[1], step: Number(scale[2]) }
	return { group: /^[a-z]+/.exec(name)?.[0] ?? name, step: undefined }
}

/**
 * every top-level color in the exported `colors` object. nested groups
 * (like the blog template's `blog1`) are skipped
 */
const catalogColors = Object.entries(colors).flatMap(([name, variable]) =>
	typeof variable === "string" ? [{ name, variable, ...parseName(name) }] : [],
)

type CatalogColor = (typeof catalogColors)[number]

function groupColors() {
	// leftover colors are keyed by null, so no color name can collide with that group
	const byGroup = new Map<string | null, CatalogColor[]>()
	for (const color of catalogColors) {
		const members = catalogColors.filter((other) => other.group === color.group)
		const key = members.length > 1 ? color.group : null
		byGroup.set(key, [...(byGroup.get(key) ?? []), color])
	}

	// steps sort numerically, after any unnumbered colors, which keep their defined order
	return [...byGroup].map(([key, members]) => ({
		key: key ?? "",
		label: key ?? "Other",
		members: members.toSorted((a, b) => (a.step ?? -1) - (b.step ?? -1)),
	}))
}

const isRawColor = (name: string): name is keyof typeof rawColors => Object.hasOwn(rawColors, name)

const swatchColor = createVar()

export default function Colors() {
	return (
		<Wrapper>
			<SectionTitle>Colors</SectionTitle>
			{groupColors().map((group) => (
				<CollapsibleGroup key={group.key} label={group.label}>
					<Grid>
						{group.members.map(({ name, variable }) => {
							const values: readonly string[] = isRawColor(name) ? rawColors[name] : []
							return (
								<Item key={name}>
									<Frame>
										<Swatch swatch={variable} />
									</Frame>
									<Name>{name}</Name>
									{values.map((value) => (
										<Value key={value}>{value}</Value>
									))}
								</Item>
							)
						})}
					</Grid>
				</CollapsibleGroup>
			))}
		</Wrapper>
	)
}

const Wrapper = styled("section", [
	f.responsive(css`
		display: grid;
		gap: 48px;
	`),
])

const SectionTitle = styled("h2", [
	f.responsive(css`
		${textStyles.h2};
		margin: 0;
	`),
])

const Grid = styled("div", [
	f.responsive(css`
		display: grid;
		padding-top: 32px;
		grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
		gap: 40px 24px;
	`),
	f.small(css`
		grid-template-columns: repeat(2, minmax(0, 1fr));
	`),
])

const Item = styled("div", [
	f.responsive(css`
		display: grid;
		gap: 6px;
		align-content: start;
	`),
])

/** a checkerboard behind the swatch, so transparent and translucent colors read as such */
const Frame = styled("div", [
	f.responsive(css`
		height: 140px;
		margin-bottom: 10px;
		border-radius: 4px;
		overflow: hidden;
		box-shadow: inset 0 0 0 1px ${catalogLine};
		background: repeating-conic-gradient(${catalogLine} 0% 25%, transparent 0% 50%) 0 0 / 16px 16px;
	`),
])

const Swatch = styled("div", {
	base: [
		f.responsive(css`
			width: 100%;
			height: 100%;
			background: ${swatchColor};
			box-shadow: inset 0 0 0 1px ${catalogLine};
		`),
	],
	tokens: {
		swatch: swatchColor,
	},
})

const Name = styled("p", [
	f.responsive(css`
		${textStyles.p2};
		margin: 0;
	`),
])

const Value = styled("p", [
	f.responsive(css`
		${textStyles.p2};
		margin: 0;
		opacity: 0.6;
	`),
])
