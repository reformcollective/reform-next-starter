"use client"

import type { FieldRoot } from "@base-ui/react/field"
import type { Form } from "@base-ui/react/form"

import { Combobox } from "@base-ui/react/combobox"
import { Field } from "@base-ui/react/field"
import { css, f, styled } from "library/styled"
import { useRef, useState, type RefObject } from "react"

import {
	disabledField,
	focusRingInset,
	formColors,
	formMotion,
	formSizes,
	formText,
	inputBox,
	popupShadow,
} from "../formTheme"

interface ComboboxFieldCommonProps {
	/** Identifies the field when a form is submitted. */
	name: string
	/** Text displayed above the combobox. */
	label: string
	/** The list of options to search and select from. */
	items: string[]
	/** Marks the field as required, appends "*" to the label. */
	required?: boolean
	/** Disables the combobox and prevents interaction. */
	disabled?: boolean
	/** Placeholder text shown in the search input. */
	placeholder?: string
	/** Helper text displayed below the combobox. */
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

interface ComboboxFieldSingleProps extends ComboboxFieldCommonProps {
	multiple?: false
	/** The controlled selected value. */
	value?: string | null
	/** The default selected value (uncontrolled). */
	defaultValue?: string | null
	/** Callback fired when the selected value changes. */
	onValueChange?: (value: string | null) => void
}

interface ComboboxFieldMultipleProps extends ComboboxFieldCommonProps {
	multiple: true
	/** The controlled selected values. */
	value?: string[]
	/** The default selected values (uncontrolled). */
	defaultValue?: string[]
	/** Callback fired when the selected values change. */
	onValueChange?: (value: string[]) => void
}

type ComboboxFieldProps = ComboboxFieldSingleProps | ComboboxFieldMultipleProps

export function ComboboxField(props: ComboboxFieldProps) {
	const {
		name,
		label,
		items,
		required,
		disabled,
		placeholder,
		hint,
		validate,
		validationMode,
		validationDebounceTime,
		actionsRef,
	} = props

	const rowRef = useRef<HTMLDivElement>(null)

	// For multiple mode: track selected values for chip rendering and validation.
	// Initialize from defaultValue; controlled value (props.value) takes precedence when provided.
	const [internalMultiValue, setInternalMultiValue] = useState<string[]>(
		props.multiple ? (props.defaultValue ?? []) : [],
	)
	const currentMultiValue = props.multiple ? (props.value ?? internalMultiValue) : []

	const handleMultiValueChange = (newValue: string[]) => {
		setInternalMultiValue(newValue)
		if (props.multiple) props.onValueChange?.(newValue)
	}

	const effectiveValidate: FieldRoot.Props["validate"] =
		validate ??
		(props.multiple && required
			? () => (currentMultiValue.length > 0 ? null : "This is a required field")
			: undefined)

	return (
		<StyledFieldRoot
			name={name}
			disabled={disabled}
			validate={effectiveValidate}
			validationMode={validationMode}
			validationDebounceTime={validationDebounceTime}
			actionsRef={actionsRef}
		>
			<Field.Label nativeLabel={false} render={<Label />}>
				{label}
				{required && " *"}
			</Field.Label>

			{props.multiple ? (
				<Combobox.Root
					multiple
					items={items}
					value={currentMultiValue}
					onValueChange={handleMultiValueChange}
				>
					<MultiInputRow ref={rowRef}>
						<Chips>
							{currentMultiValue.map((item) => (
								<Chip key={item}>
									<ChipText>{item}</ChipText>
									<ChipRemove aria-label={`Remove ${item}`}>
										<Glyph>×</Glyph>
									</ChipRemove>
								</Chip>
							))}
						</Chips>
						<MultiInput placeholder={currentMultiValue.length === 0 ? (placeholder ?? "") : ""} />
					</MultiInputRow>
					<Combobox.Portal>
						<Combobox.Positioner sideOffset={8} anchor={rowRef}>
							<Popup>
								<Empty>No results</Empty>
								<List>
									{(item: string) => (
										<Item key={item} value={item}>
											<Combobox.ItemIndicator render={<ItemIndicator />}>✓</Combobox.ItemIndicator>
											<ItemText>{item}</ItemText>
										</Item>
									)}
								</List>
							</Popup>
						</Combobox.Positioner>
					</Combobox.Portal>
				</Combobox.Root>
			) : (
				<Combobox.Root
					required={required}
					items={items}
					value={props.value}
					defaultValue={props.defaultValue}
					onValueChange={props.onValueChange}
				>
					<InputRow ref={rowRef}>
						<ComboboxInput placeholder={placeholder} />
						<ComboboxTrigger>
							<Combobox.Icon render={<Chevron />}>▾</Combobox.Icon>
						</ComboboxTrigger>
					</InputRow>
					<Combobox.Portal>
						<Combobox.Positioner sideOffset={8} anchor={rowRef}>
							<Popup>
								<Empty>No results</Empty>
								<List>
									{(item: string) => (
										<Item key={item} value={item}>
											<Combobox.ItemIndicator render={<ItemIndicator />}>✓</Combobox.ItemIndicator>
											<ItemText>{item}</ItemText>
										</Item>
									)}
								</List>
							</Popup>
						</Combobox.Positioner>
					</Combobox.Portal>
				</Combobox.Root>
			)}

			{hint && <Description>{hint}</Description>}
			{props.multiple ? (
				<Field.Validity>
					{({ validity, error }) =>
						validity.customError ? (
							<Field.Error render={<ErrorMessage />}>{error}</Field.Error>
						) : null
					}
				</Field.Validity>
			) : (
				<Field.Error render={<ErrorMessage />} />
			)}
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

const Label = styled("div", [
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

// ─── Single input row ─────────────────────────────────────────────────────────

const InputRow = styled("div", [
	f.responsive(css`
		${inputBox}
		display: flex;
		padding: 0;
		overflow: hidden;

		&:focus-within {
			${focusRingInset}
		}
	`),
])

// ─── Multiple input row ───────────────────────────────────────────────────────

const MultiInputRow = styled("div", [
	f.responsive(css`
		${inputBox}
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 2px;
		height: auto;
		min-height: ${formSizes.height};
		padding: 4px 6px;

		&:focus-within {
			${focusRingInset}
		}
	`),
])

const Chips = styled(Combobox.Chips, [
	f.responsive(css`
		display: contents;
	`),
])

const Chip = styled(Combobox.Chip, [
	f.responsive(css`
		display: flex;
		align-items: center;
		background-color: ${formColors.surfaceActive};
		color: ${formColors.text};
		border-radius: ${formSizes.radiusSmall};
		padding: 3px 3px 3px 8px;
		gap: 4px;
		outline: 0;
		cursor: default;

		&:focus-within {
			background-color: ${formColors.accent};
			color: ${formColors.textOnAccent};
		}

		@media (hover: hover) {
			&[data-highlighted] {
				background-color: ${formColors.accent};
				color: ${formColors.textOnAccent};
			}
		}
	`),
])

const ChipRemove = styled(Combobox.ChipRemove, [
	f.responsive(css`
		display: flex;
		align-items: center;
		justify-content: center;
		border: none;
		border-radius: ${formSizes.radiusSmall};
		background: transparent;
		cursor: pointer;
		color: inherit;
		padding: 4px;

		@media (hover: hover) {
			&:hover {
				background: ${formColors.surfaceHover};
			}
		}
	`),
])

/** chips and their remove buttons are flex containers, so text styles go on these spans */
const ChipText = styled("span", [
	f.responsive(css`
		${formText.small};
	`),
])

const Glyph = styled("span", [
	f.responsive(css`
		${formText.small};
	`),
])

// ─── Shared input / trigger ───────────────────────────────────────────────────

const ComboboxInput = styled(Combobox.Input, [
	f.responsive(css`
		${formText.body};
		flex: 1;
		align-self: stretch;
		box-sizing: border-box;
		padding: 0 ${formSizes.paddingInline};
		border: none;
		outline: none;
		background: transparent;
		color: ${formColors.text};

		&::placeholder {
			color: ${formColors.placeholder};
		}
	`),
])

const MultiInput = styled(Combobox.Input, [
	f.responsive(css`
		${formText.body};
		flex: 1;
		min-width: 48px;
		height: 32px;
		border: none;
		outline: none;
		background: transparent;
		color: ${formColors.text};
		padding-left: 6px;

		&::placeholder {
			color: ${formColors.placeholder};
		}
	`),
])

const ComboboxTrigger = styled(Combobox.Trigger, [
	f.responsive(css`
		display: flex;
		align-items: center;
		justify-content: center;
		width: 40px;
		align-self: stretch;
		border: none;
		background: transparent;
		cursor: pointer;
		flex-shrink: 0;
	`),
])

const Chevron = styled("span", [
	f.responsive(css`
		${formText.body};
		color: ${formColors.textMuted};
	`),
])

// ─── Popup ────────────────────────────────────────────────────────────────────

const Popup = styled(Combobox.Popup, [
	f.responsive(css`
		background: ${formColors.background};
		border-radius: ${formSizes.radius};
		border: 1px solid ${formColors.border};
		box-shadow: ${popupShadow};
		color: ${formColors.text};
		width: var(--anchor-width);
		max-width: var(--available-width);
		transition:
			opacity ${formMotion.duration} ${formMotion.ease},
			transform ${formMotion.duration} ${formMotion.ease};
		transform-origin: var(--transform-origin);

		&[data-starting-style],
		&[data-ending-style] {
			opacity: 0;
			transform: scale(0.95);
		}
	`),
])

const List = styled(Combobox.List, [
	f.responsive(css`
		box-sizing: border-box;
		overflow-y: auto;
		overscroll-behavior: contain;
		padding-block: 8px;
		scroll-padding-block: 8px;
		outline: none;
		max-height: min(23rem, var(--available-height));

		&[data-empty] {
			padding: 0;
		}
	`),
])

const Empty = styled(Combobox.Empty, [
	f.responsive(css`
		&:not(:empty) {
			${formText.small};
			color: ${formColors.placeholder};
			padding: 1rem;
		}
	`),
])

const Item = styled(Combobox.Item, [
	f.responsive(css`
		box-sizing: border-box;
		display: grid;
		grid-template-columns: 0.75rem 1fr;
		gap: 8px;
		align-items: center;
		padding-block: 8px;
		padding-left: 16px;
		padding-right: 32px;
		cursor: default;
		color: ${formColors.text};
		outline: none;

		&[data-highlighted] {
			z-index: 0;
			position: relative;
			color: ${formColors.textOnAccent};
		}

		&[data-highlighted]::before {
			content: "";
			z-index: -1;
			position: absolute;
			inset-block: 0;
			inset-inline: 8px;
			border-radius: ${formSizes.radiusSmall};
			background-color: ${formColors.text};
		}
	`),
])

const ItemIndicator = styled("span", [
	f.responsive(css`
		${formText.icon};
		grid-column-start: 1;
	`),
])

const ItemText = styled("span", [
	f.responsive(css`
		${formText.body};
		grid-column-start: 2;
	`),
])
