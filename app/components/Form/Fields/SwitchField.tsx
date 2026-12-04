"use client"

import type { FieldRoot } from "@base-ui/react/field"
import type { Form } from "@base-ui/react/form"

import { Field } from "@base-ui/react/field"
import { Switch } from "@base-ui/react/switch"
import { css, f, styled } from "library/styled"
import { type RefObject } from "react"

import { disabledField, focusRing, formColors, formMotion, formSizes, formText } from "../formTheme"

interface SwitchFieldProps {
	/** Identifies the field when a form is submitted. */
	name: string
	/** Text displayed next to the switch. */
	label: string
	/** Disables the switch and prevents interaction. */
	disabled?: boolean
	/** Helper text displayed below the switch. */
	hint?: string
	/** Initial checked state for an uncontrolled switch. */
	defaultChecked?: boolean
	/** Controlled checked state. */
	checked?: boolean
	/** Callback fired when the checked state changes. */
	onCheckedChange?: (checked: boolean) => void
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

export function SwitchField({
	name,
	label,
	disabled,
	hint,
	defaultChecked,
	checked,
	onCheckedChange,
	validate,
	validationMode,
	validationDebounceTime,
	actionsRef,
}: SwitchFieldProps) {
	return (
		<StyledFieldRoot
			name={name}
			disabled={disabled}
			validate={validate}
			validationMode={validationMode}
			validationDebounceTime={validationDebounceTime}
			actionsRef={actionsRef}
		>
			<SwitchLabel>
				<LabelText>{label}</LabelText>
				<SwitchControl
					defaultChecked={defaultChecked}
					checked={checked}
					onCheckedChange={onCheckedChange}
				>
					<SwitchThumb />
				</SwitchControl>
			</SwitchLabel>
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

const SwitchLabel = styled(Field.Label, [
	f.responsive(css`
		display: flex;
		align-items: center;
		gap: 12px;
		color: ${formColors.text};
		cursor: pointer;
	`),
])

const LabelText = styled("span", [
	f.responsive(css`
		${formText.body};
	`),
])

const SwitchControl = styled(Switch.Root, [
	f.responsive(css`
		display: flex;
		align-items: center;
		width: 44px;
		height: 24px;
		padding: 2px;
		box-sizing: border-box;
		border-radius: 999px;
		border: none;
		cursor: pointer;
		flex-shrink: 0;
		background: linear-gradient(90deg, ${formColors.accent} 35%, ${formColors.control} 65%);
		background-size: 200% 100%;
		background-position-x: 100%;
		transition: background-position-x ${formMotion.duration} ${formMotion.ease};

		&[data-checked] {
			background-position-x: 0%;
		}

		&:focus-visible {
			${focusRing}
		}
	`),
])

const SwitchThumb = styled(Switch.Thumb, [
	f.responsive(css`
		aspect-ratio: 1 / 1;
		height: 100%;
		border-radius: 50%;
		background: ${formColors.background};
		box-shadow: 0 1px 2px rgb(0 0 0 / 20%);
		transition: translate ${formMotion.duration} ${formMotion.ease};
		translate: 0 0;

		[data-checked] & {
			translate: 20px 0;
		}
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
