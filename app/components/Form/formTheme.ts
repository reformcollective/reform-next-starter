import { colors } from "app/styles/colors.css"
import textStyles from "app/styles/text"
import { css } from "library/styled"

/**
 * text styles for every part of a field. capsize styles only go on elements that
 * directly hold text, never on flex or grid wrappers.
 *
 * Changed shared styles here, or edit components individually as needed to match design.
 */
export const formText = {
	body: textStyles.p1, // labels, legends, typed values, options
	small: textStyles.p2, // hints, errors, chips, slider values
	icon: textStyles.p3, // small glyphs like the checkbox tick
}

export const formSizes = {
	radius: "8px", // text inputs, selects, the number field, popups
	radiusSmall: "4px", // checkboxes, chips, highlighted options
	height: "48px", // text inputs, selects, the number field
	paddingInline: "16px",
	controlSize: "18px", //  checkboxes, radios, slider thumbs
	gap: "6px", // between a field's label, control and hint
}

export const formMotion = {
	duration: "150ms",
	ease: "ease",
}

export const formColors = {
	text: colors.black,
	textMuted: colors.dark100,
	placeholder: `color-mix(in srgb, ${colors.black} 40%, transparent)`,
	textOnAccent: colors.white,

	accent: colors.blue,
	error: colors.red,
	success: colors.green,

	/** text inputs, selects, popups */
	border: colors.light300,
	/** checkbox and radio borders, the switch's off track */
	control: colors.light300,

	/** checkbox and radio boxes, thumbs, popups */
	background: colors.white,
	surface: colors.light100,
	surfaceHover: colors.light200,
	surfaceActive: colors.light300,
}

export const popupShadow = "0 10px 15px -3px rgb(0 0 0 / 10%), 0 4px 6px -4px rgb(0 0 0 / 10%)"

const focusOutline = `outline: 2px solid ${formColors.accent};`

// For small controls: checkboxes, radios, switches, slider thumbs
export const focusRing = css`
	${focusOutline}
	outline-offset: 2px;
`

// For bordered boxes like text inputs, where the ring sits over the border
export const focusRingInset = css`
	${focusOutline}
	outline-offset: -1px;
`

// Goes on each field's root. Base UI sets data-disabled there when the field is disabled
export const disabledField = css`
	&[data-disabled] {
		opacity: 0.5;
	}

	&[data-disabled],
	&[data-disabled] * {
		cursor: not-allowed;
	}
`

/**
 * The bordered box shared by text inputs, the select trigger and combobox rows.
 * fields add their own focus selector, since some focus the box and some an input inside it
 */
export const inputBox = css`
	box-sizing: border-box;
	width: 100%;
	height: ${formSizes.height};
	margin: 0;
	padding: 0 ${formSizes.paddingInline};
	border: 1px solid ${formColors.border};
	border-radius: ${formSizes.radius};
	font-family: inherit;
	background-color: transparent;
	color: ${formColors.text};

	&::placeholder {
		color: ${formColors.placeholder};
	}

	[data-invalid] &,
	&[data-invalid] {
		border-color: ${formColors.error};
	}
`
