import textStyles from "app/styles/text"
import { css, f, styled } from "library/styled"

import { catalogFill } from "./catalogStyles"
import ChevronSVG from "./chevron.inline.svg"

/**
 * a group header that collapses its content when clicked. built on <details>, so it
 * needs no client JS and keyboard support comes from the browser. starts open.
 */
export default function CollapsibleGroup({
	label,
	children,
}: {
	label: string
	children: React.ReactNode
}) {
	return (
		<Details open>
			<Summary>
				<Heading>{label}</Heading>
				<Chevron aria-hidden="true" />
			</Summary>
			{children}
		</Details>
	)
}

const Details = styled("details", [
	f.responsive(css`
		display: block;
	`),
])

const Summary = styled("summary", [
	f.responsive(css`
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		padding: 14px 16px;
		border-radius: 4px;
		background: ${catalogFill};
		cursor: pointer;
		list-style: none;

		&::-webkit-details-marker {
			display: none;
		}
	`),
])

const Heading = styled("h3", [
	f.responsive(css`
		${textStyles.p1};
		margin: 0;
	`),
])

/** points down while closed, up while open */
const Chevron = styled(ChevronSVG, [
	f.responsive(css`
		flex-shrink: 0;
		width: 10px;
		height: 6px;
		transform: scaleY(-1);
		transition: transform 0.2s ease;

		details[open] > summary > & {
			transform: none;
		}
	`),
])
