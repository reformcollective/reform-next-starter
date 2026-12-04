import textStyles, { textStyleSpecs, type TextStyleSpec as Spec } from "app/styles/text"
import { css, f, styled } from "library/styled"

import { catalogLine } from "./catalogStyles"
import CollapsibleGroup from "./CollapsibleGroup"

const specEntries: [string, Spec][] = Object.entries(textStyleSpecs)

// unmatched styles land in "Other"
const groups = [
	{ label: "Headings", test: /^h\d/ },
	{ label: "Body", test: /^p\d/ },
	{ label: "Kicker", test: /^kicker/ },
	{ label: "Links", test: /^link/ },
]

const weightNames: Record<number, string> = {
	100: "Thin",
	200: "ExtraLight",
	300: "Light",
	400: "Regular",
	500: "Medium",
	600: "SemiBold",
	700: "Bold",
	800: "ExtraBold",
	900: "Black",
}

const round = (value: number) => Number(value.toFixed(2)) || 0

function getGroupLabel(name: string) {
	return groups.find((group) => group.test.test(name))?.label ?? "Other"
}

function getFamilyName(spec: Spec) {
	const first = spec.fontFamily.style.fontFamily.split(",")[0] ?? ""
	return first.replaceAll(/["']/g, "").trim()
}

function getFacts(spec: Spec) {
	const weight = spec.fontWeight ?? 400
	const weightName = weightNames[weight]
	const letterSpacingPercent = round((spec.letterSpacingPx / spec.fontSizePx) * 100)

	const facts = [
		["Family", getFamilyName(spec)],
		["Size", `${spec.fontSizePx}px`],
		["Weight", weightName ? `${weightName} ${weight}` : `${weight}`],
		["Line Height", `${spec.lineHeightPercent ?? 100}%`],
		["Letter Spacing", `${letterSpacingPercent}% (${round(spec.letterSpacingPx)}px)`],
	]
	if (spec.fontStyle && spec.fontStyle !== "normal") facts.push(["Style", spec.fontStyle])
	if (spec.textTransform && spec.textTransform !== "none")
		facts.push(["Transform", spec.textTransform])

	return facts
}

export default function TextStyles() {
	const labels = [...groups.map((group) => group.label), "Other"]
	const grouped = labels
		.map((label) => ({
			label,
			entries: specEntries.filter(([name]) => getGroupLabel(name) === label),
		}))
		.filter((group) => group.entries.length > 0)

	return (
		<Wrapper>
			<SectionTitle>Typography</SectionTitle>
			{grouped.map((group) => (
				<CollapsibleGroup key={group.label} label={group.label}>
					{group.entries.map(([name, spec]) => (
						<Row key={name}>
							<Sample textStyle={name}>{name}</Sample>
							<Facts>
								{getFacts(spec).map(([label, value]) => (
									<Fact key={label}>
										<FactLabel>{label}</FactLabel>
										<FactValue>{value}</FactValue>
									</Fact>
								))}
							</Facts>
						</Row>
					))}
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

const Row = styled("div", [
	f.responsive(css`
		display: grid;
		grid-template-columns: minmax(0, 1fr) 280px;
		gap: 40px;
		align-items: start;
		padding: 40px 0;
		border-bottom: 1px solid ${catalogLine};
	`),
	f.small(css`
		grid-template-columns: minmax(0, 1fr);
		gap: 24px;
	`),
])

/** one variant per text style, so each sample renders in its own style */
const Sample = styled("p", {
	base: [
		f.responsive(css`
			margin: 0;
			overflow-wrap: anywhere;
		`),
	],
	variants: {
		textStyle: Object.fromEntries(
			Object.entries(textStyles)
				.filter((entry): entry is [string, string] => typeof entry[1] === "string")
				.map(([name, style]) => [name, [f.responsive(style)]]),
		),
	},
})

const Facts = styled("dl", [
	f.responsive(css`
		display: grid;
		margin: 0;
	`),
])

const Fact = styled("div", [
	f.responsive(css`
		display: flex;
		justify-content: space-between;
		gap: 16px;
		padding: 10px 0;

		& + & {
			border-top: 1px solid ${catalogLine};
		}

		&:first-child {
			padding-top: 0;
		}

		&:last-child {
			padding-bottom: 0;
		}
	`),
])

const FactLabel = styled("dt", [
	f.responsive(css`
		${textStyles.p2};
		opacity: 0.6;
	`),
])

const FactValue = styled("dd", [
	f.responsive(css`
		${textStyles.p2};
		margin: 0;
		text-align: right;
	`),
])
