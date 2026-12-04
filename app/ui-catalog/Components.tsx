import FAQAccordion from "app/components/Accordion"
import textStyles from "app/styles/text"
import UniversalLink from "library/link"
import { css, f, styled } from "library/styled"

import { catalogLine } from "./catalogStyles"
import CollapsibleGroup from "./CollapsibleGroup"
import { faqItems } from "./components/dummyData"
import FormFieldsDemo from "./components/FormFieldsDemo"
import Specimen from "./components/Specimen"

/**
 * live examples of the site's components, filled with dummy data from
 * ./components/dummyData. add a group here when you build a new component.
 */
export default function Components() {
	return (
		<Wrapper>
			<SectionTitle>Components</SectionTitle>

			{/*
			 * TODO: add this project's own components here as they're built, above the starter
			 * components below. Buttons usually come first: render every button variant the site
			 * uses (primary, secondary, icon, ...) in its main states, with dummy content.
			 * Replace this placeholder group once real components are in.
			 */}
			<CollapsibleGroup label="Project Components">
				<Todo>
					TODO: Add this project&apos;s components here as they&apos;re built (e.g., animated button
					variants used across the site). Add each one by hand in app/ui-catalog/Components.tsx.
				</Todo>
			</CollapsibleGroup>

			<CollapsibleGroup label="Form Fields">
				<FormFieldsDemo />
			</CollapsibleGroup>

			<CollapsibleGroup label="Accordion">
				<FullWidth>
					<Specimen label="FAQAccordion">
						<FAQAccordion items={faqItems} />
					</Specimen>
				</FullWidth>
			</CollapsibleGroup>

			<CollapsibleGroup label="UniversalLink">
				<Specimens>
					<Specimen label="Internal link">
						<UniversalLink href="/">Go to the home page</UniversalLink>
					</Specimen>
					<Specimen label="External link">
						<UniversalLink href="https://example.com">Visit example.com</UniversalLink>
					</Specimen>
					<Specimen label="Button">
						<UniversalLink type="button">Click me</UniversalLink>
					</Specimen>
				</Specimens>
			</CollapsibleGroup>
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

const Specimens = styled("div", [
	f.responsive(css`
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 40px;
		align-items: start;
		padding: 40px 0;
	`),
	f.small(css`
		grid-template-columns: minmax(0, 1fr);
	`),
])

const Todo = styled("p", [
	f.responsive(css`
		${textStyles.p1};
		margin: 40px 0;
		padding: 24px;
		border: 1px dashed ${catalogLine};
		border-radius: 4px;
		opacity: 0.7;
	`),
])

/** for components that need the full width to look like they do on a page */
const FullWidth = styled("div", [
	f.responsive(css`
		padding: 40px 0;
	`),
])
