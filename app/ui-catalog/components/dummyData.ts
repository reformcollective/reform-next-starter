import type FAQAccordion from "app/components/Accordion"
import type { ComponentProps } from "react"

export const roleOptions = [
	{ value: "design", label: "Design" },
	{ value: "engineering", label: "Engineering" },
	{ value: "marketing", label: "Marketing" },
	{ value: "operations", label: "Operations" },
]

export const interestOptions = [
	{ value: "branding", label: "Branding" },
	{ value: "web", label: "Websites" },
	{ value: "motion", label: "Motion" },
]

export const cityOptions = ["Berlin", "Lisbon", "Madrid", "Paris", "Rome", "Vienna"]

export const tabItems = [
	{ value: "design", label: "Design", text: "Shapes the look and feel before anything is built." },
	{ value: "build", label: "Build", text: "Turns the approved designs into a working site." },
	{ value: "launch", label: "Launch", text: "Puts the site live and checks it works as expected." },
	{ value: "archive", label: "Archive", text: "", disabled: true },
]

/** a plain paragraph block, in the shape Sanity's Portable Text stores it */
function paragraph(key: string, text: string) {
	return {
		_type: "block" as const,
		_key: key,
		style: "normal" as const,
		markDefs: [],
		children: [{ _type: "span" as const, _key: `${key}-span`, text, marks: [] }],
	}
}

function bullet(key: string, text: string) {
	return { ...paragraph(key, text), listItem: "bullet" as const, level: 1 }
}

export const faqItems: NonNullable<ComponentProps<typeof FAQAccordion>["items"]> = [
	{
		_type: "faqItem",
		_key: "faq-1",
		question: "What is this page for?",
		answer: [
			paragraph(
				"faq-1-a",
				"It shows the building blocks this site is made from, so designers and developers can see what exists and how it looks.",
			),
		],
	},
	{
		_type: "faqItem",
		_key: "faq-2",
		question: "Where does the content come from?",
		answer: [
			paragraph(
				"faq-2-a",
				"Everything here is dummy data written in code. Nothing is fetched from the CMS.",
			),
		],
	},
	{
		_type: "faqItem",
		_key: "faq-3",
		question: "Can an answer hold a list?",
		answer: [
			paragraph("faq-3-a", "Yes. Answers support:"),
			bullet("faq-3-b", "bold and italic text"),
			bullet("faq-3-c", "bulleted and numbered lists"),
			bullet("faq-3-d", "links"),
		],
	},
]
