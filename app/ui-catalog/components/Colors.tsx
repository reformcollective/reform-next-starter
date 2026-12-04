import { createVar } from "@vanilla-extract/css"
import { colors, flatColors, rawColors } from "app/styles/colors.css"
import textStyles from "app/styles/text"
import { css, f, styled } from "library/styled"

import { catalogLine } from "./catalogStyles"
import CollapsibleGroup from "./CollapsibleGroup"

/** `light100` → group "light", step 100. `surfaceDark` → group "surface" */
function parseName(name: string) {
	const scale = /^(.+?)[-_]?(\d+)$/.exec(name)
	if (scale?.[1] && scale[2]) return { group: scale[1], step: Number(scale[2]) }
	return { group: /^[a-z]+/.exec(name)?.[0] ?? name, step: undefined }
}

// nested groups like `blog1` are skipped
const catalogColors = Object.entries(colors).flatMap(([name, variable]) =>
	typeof variable === "string" ? [{ name, variable, ...parseName(name) }] : [],
)

type CatalogColor = (typeof catalogColors)[number]

function groupColors() {
	// groups of one are merged under null ("Other"), which no color name can collide with
	const byGroup = new Map<string | null, CatalogColor[]>()
	for (const color of catalogColors) {
		const members = catalogColors.filter((other) => other.group === color.group)
		const key = members.length > 1 ? color.group : null
		byGroup.set(key, [...(byGroup.get(key) ?? []), color])
	}

	return [...byGroup].map(([key, members]) => ({
		key: key ?? "",
		label: key ?? "Other",
		members: members.toSorted((a, b) => (a.step ?? -1) - (b.step ?? -1)),
	}))
}

const isRawColor = (name: string): name is keyof typeof rawColors => Object.hasOwn(rawColors, name)

// matched by variable, so aliases like `primary: flatColors.blue` still show their values
const rawNameByVariable = new Map<string, string>(
	Object.entries(flatColors).map(([name, variable]) => [variable, name]),
)

function getRawValues(variable: string): readonly string[] {
	const rawName = rawNameByVariable.get(variable)
	return rawName && isRawColor(rawName) ? rawColors[rawName] : []
}

const swatchColor = createVar()

export default function Colors() {
	return (
		<Wrapper>
			<SectionTitle>Colors</SectionTitle>
			{groupColors().map((group) => (
				<CollapsibleGroup key={group.key} label={group.label}>
					<Grid>
						{group.members.map(({ name, variable }) => (
							<Item key={name}>
								<Frame>
									<Swatch swatch={variable} />
								</Frame>
								<Name>{name}</Name>
								{getRawValues(variable).map((value) => (
									<Value key={value}>{value}</Value>
								))}
							</Item>
						))}
					</Grid>
				</CollapsibleGroup>
			))}
		</Wrapper>
	)
}

const Wrapper = styled("section", [
	f.responsive(css`
		display: grid;
		grid-template-columns: minmax(0, 1fr);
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
		gap: 8px;
		align-content: start;
	`),
])

/** checkerboard so transparent colors read as such */
const Frame = styled("div", [
	f.responsive(css`
		height: 140px;
		margin-bottom: 10px;
		border-radius: 4px;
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
