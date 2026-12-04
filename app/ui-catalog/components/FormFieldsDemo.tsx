"use client"

import type { FieldRoot } from "@base-ui/react/field"

import {
	CheckboxField,
	CheckboxGroupField,
	ComboboxField,
	InputField,
	NumberField,
	RadioGroupField,
	SelectField,
	SliderField,
	SwitchField,
	TextAreaField,
} from "app/components/Form/Fields"
import textStyles from "app/styles/text"
import { css, f, styled } from "library/styled"
import { useEffect, useRef, type RefObject } from "react"

import { catalogLine } from "../catalogStyles"
import { cityOptions, interestOptions, roleOptions } from "./dummyData"
import Specimen from "./Specimen"

interface DemoProps {
	name: string
	disabled?: boolean
	validate?: FieldRoot.Props["validate"]
	actionsRef?: RefObject<FieldRoot.Actions | null>
}

/** every form field, each shown as default, disabled, and with an error */
const fields: { title: string; Demo: (props: DemoProps) => React.ReactNode }[] = [
	{
		title: "InputField",
		Demo: (props) => (
			<InputField
				{...props}
				label="Full name"
				placeholder="Jane Doe"
				hint="As it appears on your ID"
				required
			/>
		),
	},
	{
		title: "TextAreaField",
		Demo: (props) => (
			<TextAreaField {...props} label="Message" placeholder="Tell us about your project" rows={4} />
		),
	},
	{
		title: "NumberField",
		Demo: (props) => <NumberField {...props} label="Team size" defaultValue={4} min={1} max={50} />,
	},
	{
		title: "SelectField",
		Demo: (props) => (
			<SelectField {...props} label="Role" placeholder="Choose a role" items={roleOptions} />
		),
	},
	{
		title: "ComboboxField",
		Demo: (props) => (
			<ComboboxField {...props} label="City" placeholder="Search cities" items={cityOptions} />
		),
	},
	{
		title: "CheckboxField",
		Demo: (props) => <CheckboxField {...props} label="I agree to the terms" />,
	},
	{
		title: "CheckboxGroupField",
		Demo: (props) => (
			<CheckboxGroupField
				{...props}
				label="Interests"
				items={interestOptions}
				defaultValue={["web"]}
			/>
		),
	},
	{
		title: "RadioGroupField",
		Demo: (props) => (
			<RadioGroupField
				{...props}
				label="Preferred role"
				items={roleOptions}
				defaultValue="design"
			/>
		),
	},
	{
		title: "SwitchField",
		Demo: (props) => <SwitchField {...props} label="Email notifications" defaultChecked />,
	},
	{
		title: "SliderField",
		Demo: (props) => <SliderField {...props} label="Budget" defaultValue={40} min={0} max={100} />,
	},
]

const failValidation = () => "Something is wrong with this field"

/**
 * renders a field whose validation always fails, and runs it once on mount, so the
 * error state shows without anyone typing. it stays in error as the value changes
 */
function ErrorState({ name, Demo }: { name: string; Demo: (props: DemoProps) => React.ReactNode }) {
	const actionsRef = useRef<FieldRoot.Actions | null>(null)

	useEffect(() => {
		actionsRef.current?.validate()
	}, [])

	return <Demo name={name} validate={failValidation} actionsRef={actionsRef} />
}

export default function FormFieldsDemo() {
	return (
		<Wrapper>
			{fields.map(({ title, Demo }) => {
				const name = title.toLowerCase()
				return (
					<Row key={title}>
						<Title>{title}</Title>
						<Specimens>
							<Specimen label="Default">
								<Demo name={`${name}-default`} />
							</Specimen>
							<Specimen label="Disabled">
								<Demo name={`${name}-disabled`} disabled />
							</Specimen>
							<Specimen label="Error">
								<ErrorState name={`${name}-error`} Demo={Demo} />
							</Specimen>
						</Specimens>
					</Row>
				)
			})}
		</Wrapper>
	)
}

const Wrapper = styled("div", [
	f.responsive(css`
		display: grid;
	`),
])

const Row = styled("div", [
	f.responsive(css`
		display: grid;
		gap: 24px;
		padding: 40px 0;
		border-bottom: 1px solid ${catalogLine};
	`),
])

const Title = styled("h4", [
	f.responsive(css`
		${textStyles.p1};
		margin: 0;
	`),
])

const Specimens = styled("div", [
	f.responsive(css`
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 40px;
		align-items: start;
	`),
	f.small(css`
		grid-template-columns: minmax(0, 1fr);
	`),
])
