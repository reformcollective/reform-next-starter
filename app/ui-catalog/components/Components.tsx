import FAQAccordion from "app/components/Accordion"
import textStyles from "app/styles/text"
import { css, f, styled } from "library/styled"

import { catalogLine } from "./catalogStyles"
import CollapsibleGroup from "./CollapsibleGroup"
import { faqItems } from "./dummyData"
import FormFieldsDemo from "./FormFieldsDemo"
import Specimen from "./Specimen"
import TabsDemo from "./TabsDemo"

export default function Components() {
	return (
		<Wrapper>
			<SectionTitle>Components</SectionTitle>

			<CollapsibleGroup label="Project Components">
				<Todo>
					TODO: Add this project&apos;s components here as they&apos;re built (e.g., animated button
					variants used across the site). Add each one by hand in
					app/ui-catalog/components/Components.tsx.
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

			<CollapsibleGroup label="Tabs">
				<TabsDemo />
			</CollapsibleGroup>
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

const FullWidth = styled("div", [
	f.responsive(css`
		padding: 40px 0;
	`),
])
