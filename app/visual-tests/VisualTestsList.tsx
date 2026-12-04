import textStyles from "app/styles/text"
import UniversalLink from "library/link"
import { PageCommitSignal } from "library/link/usePageTransition"
import { css, f, styled } from "library/styled"

export const testPrefix = "/visual-tests/"

export function VisualTestsList({ tests }: { tests: string[] }) {
	return (
		<Wrapper>
			<PageCommitSignal />
			<Intro>
				<BackLink href="/">← Back to home</BackLink>
				<Title>Visual Tests</Title>
				<Description>
					Test pages for the more complex behavior in the starter and library, like animation
					techniques, scroll and pin effects, video playback, and page transitions. Use them to
					check that these still work after a change. For colors and text styles, see the UI
					Catalog.
				</Description>
			</Intro>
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
		gap: 48px;
		padding: calc(var(--site-header-height, 0px) + 60px) 0 48px;
	`),
])

/** matches the UI catalog's intro (app/ui-catalog/page.tsx) */
const Intro = styled("header", [
	f.responsive(css`
		display: grid;
		gap: 16px;
		max-width: 640px;
	`),
])

const BackLink = styled(UniversalLink, [
	f.responsive(css`
		${textStyles.p1};
		justify-self: start;
		margin-bottom: 24px;
	`),
])

const Title = styled("h1", [
	f.responsive(css`
		${textStyles.h1};
		margin: 0;
	`),
])

const Description = styled("p", [
	f.responsive(css`
		${textStyles.p1};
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
