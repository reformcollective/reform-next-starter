import textStyles from "app/styles/text"
import { PageCommitSignal } from "library/link/usePageTransition"
import { css, f, styled } from "library/styled"

import Colors from "./Colors"
import TextStyles from "./TextStyles"

export default function UICatalog() {
	return (
		<Wrapper>
			<PageCommitSignal />
			<Intro>
				<Title>UI Catalog</Title>
				<Description>
					A reference for designers and developers of what this site is built from. Colors and text
					styles are read directly from the code in app/styles, so this page stays in sync as they
					change.
				</Description>
				<Description>Components: TODO</Description>
			</Intro>
			<Colors />
			<TextStyles />
		</Wrapper>
	)
}

const Wrapper = styled("div", [
	f.responsive(css`
		grid-column: main;
		display: grid;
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
