"use client"

import type { FieldRoot } from "@base-ui/react/field"
import type { Form } from "@base-ui/react/form"

import { Field } from "@base-ui/react/field"
import { NumberField as BaseNumberField } from "@base-ui/react/number-field"
import { css, f, styled } from "library/styled"
import { type RefObject } from "react"

import { disabledField, focusRingInset, formColors, formSizes, formText } from "../formTheme"

interface NumberFieldProps {
	/** Identifies the field when a form is submitted. */
	name: string
	/** Text displayed above the number input. */
	label: string
	/** Marks the field as required, appends "*" to the label. */
	required?: boolean
	/** Disables the number field and prevents interaction. */
	disabled?: boolean
	/** Helper text displayed below the number field. */
	hint?: string
	/** Initial value for an uncontrolled field. */
	defaultValue?: number
	/** Controlled value. */
	value?: number
	/** Minimum allowed value. */
	min?: number
	/** Maximum allowed value. */
	max?: number
	/** Step increment for the +/− buttons. @default 1 */
	step?: number
	/** Callback fired when the value changes. */
	onValueChange?: (value: number) => void
	/**
	 * Custom validation function. Receives `(value, formValues)`.
	 * Return `null` if valid, or a string/string[] of error messages.
	 */
	validate?: FieldRoot.Props["validate"]
	/**
	 * When to run validation.
	 * - `"onSubmit"` — on form submit, re-validates on change after first failure.
	 * - `"onBlur"` — when the field loses focus.
	 * - `"onChange"` — on every change.
	 * @default "onSubmit"
	 */
	validationMode?: Form.ValidationMode
	/** Debounce time (ms) for the `validate` function when using `"onChange"`. @default 0 */
	validationDebounceTime?: number
	/** Ref exposing imperative actions like `validate()` for cross-field validation. */
	actionsRef?: RefObject<FieldRoot.Actions | null>
}

export function NumberField({
	name,
	label,
	required,
	disabled,
	hint,
	defaultValue,
	value,
	min,
	max,
	step,
	onValueChange,
	validate,
	validationMode,
	validationDebounceTime,
	actionsRef,
}: NumberFieldProps) {
	return (
		<StyledFieldRoot
			name={name}
			disabled={disabled}
			validate={validate}
			validationMode={validationMode}
			validationDebounceTime={validationDebounceTime}
			actionsRef={actionsRef}
		>
			<Label>
				{label}
				{required && " *"}
			</Label>
			<BaseNumberField.Root
				required={required}
				defaultValue={defaultValue}
				value={value}
				min={min}
				max={max}
				step={step}
				onValueChange={
					onValueChange
						? (v) => {
								if (v !== null) onValueChange(v)
							}
						: undefined
				}
			>
				<Group>
					<Decrement>
						<Glyph>−</Glyph>
					</Decrement>
					<NumberInput />
					<Increment>
						<Glyph>+</Glyph>
					</Increment>
				</Group>
			</BaseNumberField.Root>
			{hint && <Description>{hint}</Description>}
			<Field.Error render={<ErrorMessage />} />
		</StyledFieldRoot>
	)
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const StyledFieldRoot = styled(Field.Root, [
	f.responsive(css`
		display: flex;
		flex-direction: column;
		align-items: start;
		gap: ${formSizes.gap};
		${disabledField}
	`),
])

const Label = styled(Field.Label, [
	f.responsive(css`
		${formText.body};
		color: ${formColors.text};
	`),
])

const Description = styled(Field.Description, [
	f.responsive(css`
		${formText.small};
		color: ${formColors.textMuted};
	`),
])

const ErrorMessage = styled("div", [
	f.responsive(css`
		${formText.small};
		color: ${formColors.error};
	`),
])

const Group = styled(BaseNumberField.Group, [
	f.responsive(css`
		display: flex;
		align-items: center;
		border: 1px solid ${formColors.border};
		box-sizing: border-box;
		height: ${formSizes.height};
		border-radius: ${formSizes.radius};
		width: fit-content;
		overflow: hidden;

		[data-invalid] & {
			border-color: ${formColors.error};
		}
	`),
])

const NumberInput = styled(BaseNumberField.Input, [
	f.responsive(css`
		${formText.body};
		box-sizing: border-box;
		width: 56px;
		height: 100%;
		border: none;
		border-left: 1px solid ${formColors.border};
		border-right: 1px solid ${formColors.border};
		text-align: center;
		color: ${formColors.text};
		background: transparent;
		z-index: 10;

		/* -2px keeps the whole ring inside the group, which clips overflow */
		&:focus {
			${focusRingInset}
			outline-offset: -2px;
		}
	`),
])

const buttonStyles = [
	f.responsive(css`
		display: flex;
		align-items: center;
		justify-content: center;
		width: ${formSizes.height};
		height: 100%;
		border: none;
		background: ${formColors.surface};
		cursor: pointer;
		color: ${formColors.text};

		@media (hover: hover) {
			&:hover {
				background: ${formColors.surfaceHover};
			}
		}

		&:active {
			background: ${formColors.surfaceActive};
		}
	`),
]

const Decrement = styled(BaseNumberField.Decrement, buttonStyles)
const Increment = styled(BaseNumberField.Increment, buttonStyles)

/** the buttons are flex containers, so the text style goes on this span instead */
const Glyph = styled("span", [
	f.responsive(css`
		${formText.body};
	`),
])
