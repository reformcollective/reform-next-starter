import textStyles from "app/styles/text"
import { css, f, styled } from "library/styled"

/** one labelled example of a component, e.g. "Disabled" above a disabled input */
export default function Specimen({
	label,
	children,
}: {
	label: string
	children: React.ReactNode
}) {
	return (
		<Wrapper>
			<Label>{label}</Label>
			{children}
		</Wrapper>
	)
}

const Wrapper = styled("div", [
	f.responsive(css`
		display: grid;
		gap: 12px;
		align-content: start;
		min-width: 0;
	`),
])

const Label = styled("p", [
	f.responsive(css`
		${textStyles.p2};
		margin: 0;
		opacity: 0.6;
	`),
])
