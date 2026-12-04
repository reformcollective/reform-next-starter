import textStyles from "app/styles/text"
import UniversalLink from "library/link"
import { PageCommitSignal } from "library/link/usePageTransition"
import { css, f, styled } from "library/styled"

export const testPrefix = "/visual-tests/"

export function VisualTestsList({ tests }: { tests: string[] }) {
	return (
		<Wrapper>
			<PageCommitSignal />
			<h1>Visual tests</h1>
			<Description>
				Test pages for the more complex behavior in the starter and library, like animation
				techniques, scroll and pin effects, video playback, and page transitions. Use them to check
				that these still work after a change. For colors and text styles, see the UI Catalog.
			</Description>
			<List>
				{tests.map((route) => (
					<Item key={route}>
						<UniversalLink href={route}>{route.slice(testPrefix.length)}</UniversalLink>
					</Item>
				))}
			</List>
		</Wrapper>
	)
}

const Wrapper = styled("div", [
	f.responsive(css`
		grid-column: main;
		display: flex;
		flex-direction: column;
		gap: 24px;
		padding: calc(var(--site-header-height, 100px) + 48px) 0 48px;
	`),
])

const Description = styled("p", [
	f.responsive(css`
		${textStyles.p1}
		max-width: 640px;
		margin: 0;
		opacity: 0.7;
	`),
])

const List = styled("ul", [
	f.responsive(css`
		display: flex;
		flex-direction: column;
		gap: 12px;
		list-style: none;
		padding: 0;
	`),
])

const Item = styled("li", [
	f.responsive(css`
		${textStyles.p1}
	`),
])
