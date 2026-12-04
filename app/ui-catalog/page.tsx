import textStyles from "app/styles/text"
import UniversalLink from "library/link"
import { PageCommitSignal } from "library/link/usePageTransition"
import { css, f, styled } from "library/styled"

import Colors from "./components/Colors"
import Components from "./components/Components"
import TextStyles from "./components/TextStyles"

export default function UICatalog() {
	return (
		<Wrapper>
			<PageCommitSignal />
			<Intro>
				<BackLink href="/">← Back to home</BackLink>
				<Title>UI Catalog</Title>
				<Description>
					A reference for designers and developers of what this site is built from. Colors and text
					styles are read directly from the code in app/styles, so this page stays in sync as they
					change.
				</Description>
				<Description>
					Components are shown with dummy data in their main states, so you can see which have been
					styled for this project and which still use the starter defaults.
				</Description>
			</Intro>
			<Colors />
			<Components />
			<TextStyles />
		</Wrapper>
	)
}

const Wrapper = styled("div", [
	f.responsive(css`
		grid-column: main;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 120px;
		padding: calc(var(--site-header-height, 0px) + 60px) 0 0;
	`),
])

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
