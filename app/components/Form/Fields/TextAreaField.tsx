"use client"

import type { FieldRoot } from "@base-ui/react/field"
import type { Form } from "@base-ui/react/form"

import { Field } from "@base-ui/react/field"
import { css, f, styled } from "library/styled"
import { useState, type RefObject } from "react"

import {
	disabledField,
	focusRingInset,
	formColors,
	formSizes,
	formText,
	inputBox,
} from "../formTheme"

interface TextAreaFieldProps {
	/** Identifies the field when a form is submitted. */
	name: string
	/** Text displayed above the textarea. */
	label: string
	/** Marks the field as required, appends "*" to the label. */
	required?: boolean
	/** Disables the textarea and prevents interaction. */
	disabled?: boolean
	/** Placeholder text shown when the textarea is empty. */
	placeholder?: string
	/** HTML autocomplete hint (e.g. "street-address", "shipping address-line1"). */
	autoComplete?: string
	/** Minimum character length for the value to be valid. */
	minLength?: number
	/** Maximum character length for the value to be valid. */
	maxLength?: number
	/** Number of visible text rows. @default 4 */
	rows?: number
	/** Helper text displayed below the textarea. */
	hint?: string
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

export function TextAreaField({
	name,
	label,
	required,
	disabled,
	placeholder,
	autoComplete,
	minLength,
	maxLength,
	rows = 4,
	hint,
	validate,
	validationMode,
	validationDebounceTime,
	actionsRef,
}: TextAreaFieldProps) {
	const [filled, setFilled] = useState(false)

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
			<TextAreaWrapper>
				<Field.Control
					render={<Control rows={rows} onChange={(e) => setFilled(e.target.value !== "")} />}
					required={required}
					placeholder={placeholder}
					autoComplete={autoComplete}
					minLength={minLength}
					maxLength={maxLength}
				/>
				<Field.Validity>
					{({ validity }) => {
						if (validity.valid === null) return null
						if (validity.valid && !filled) return null
						return (
							<IconSlot>
								{validity.valid ? (
									<ValidIcon aria-hidden>✓</ValidIcon>
								) : (
									<ErrorIcon aria-hidden>✕</ErrorIcon>
								)}
							</IconSlot>
						)
					}}
				</Field.Validity>
			</TextAreaWrapper>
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

const TextAreaWrapper = styled("div", [
	f.responsive(css`
		position: relative;
		width: 100%;
	`),
])

const Control = styled("textarea", [
	f.responsive(css`
		${inputBox}
		${formText.body};
		height: auto;
		padding-block: 12px;
		max-width: 100%;
		overflow-wrap: anywhere;

		&:focus {
			${focusRingInset}
		}
	`),
])

const IconSlot = styled("span", [
	f.responsive(css`
		position: absolute;
		right: 12px;
		top: 16px;
		display: flex;
		align-items: center;
		pointer-events: none;
	`),
])

const ValidIcon = styled("span", [
	f.responsive(css`
		${formText.small};
		color: ${formColors.success};
	`),
])

const ErrorIcon = styled("span", [
	f.responsive(css`
		${formText.small};
		color: ${formColors.error};
	`),
])
