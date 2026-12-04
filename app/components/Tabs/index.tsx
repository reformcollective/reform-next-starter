"use client"

/**
 * Minimally styled wrappers around Base UI Tabs (https://base-ui.com/react/components/tabs).
 * Base UI handles keyboard navigation, ARIA, and the indicator's position. These parts only
 * add layout and neutral defaults, so restyle them freely per project.
 *
 * @example tabs that switch content
 * <Tabs defaultValue="design">
 *   <TabsList>
 *     <TabsIndicator />
 *     <TabsTrigger value="design">
 *       <TabsTriggerLabel>Design</TabsTriggerLabel>
 *     </TabsTrigger>
 *     <TabsTrigger value="build">
 *       <TabsTriggerLabel>Build</TabsTriggerLabel>
 *     </TabsTrigger>
 *   </TabsList>
 *   <TabsPanel value="design">...</TabsPanel>
 *   <TabsPanel value="build">...</TabsPanel>
 * </Tabs>
 *
 * Styling hooks:
 * - `TabsTrigger`: `[data-active]` on the active tab, `[data-disabled]` on disabled ones
 * - `TabsIndicator`: Base UI sets `--active-tab-left`, `--active-tab-top`, `--active-tab-width`
 *   and `--active-tab-height` on it. It stays hidden until hydration unless you pass
 *   `renderBeforeHydration`. Leave it out for tabs without a sliding indicator
 * - `TabsPanel`: inactive panels are unmounted. Pass `keepMounted` to keep them in the DOM
 *   (hidden), e.g. for SEO or enter animations with `[data-starting-style]`/`[data-ending-style]`
 * - every part: `[data-orientation]` and `[data-activation-direction]`
 *
 * To style one instance differently, wrap a part again: `styled(TabsTrigger, [...])`.
 */

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import textStyles from "app/styles/text"
import { css, f, styled } from "library/styled"

export const Tabs = styled(TabsPrimitive.Root, [
	f.responsive(css`
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 32px;

		/* list on the left, panels on the right */
		&[data-orientation="vertical"] {
			grid-template-columns: auto minmax(0, 1fr);
			align-items: start;
		}
	`),
])

/** scrolls sideways instead of overflowing when the tabs don't fit */
export const TabsList = styled(TabsPrimitive.List, [
	f.responsive(css`
		position: relative;
		display: flex;
		gap: 4px;
		overflow-x: auto;
		scrollbar-width: none;

		&[data-orientation="vertical"] {
			flex-direction: column;
		}
	`),
])

export const TabsIndicator = styled(TabsPrimitive.Indicator, [
	f.responsive(css`
		position: absolute;
		z-index: 0;
		top: 0;
		left: 0;
		width: var(--active-tab-width);
		height: var(--active-tab-height);
		transform: translate(var(--active-tab-left), var(--active-tab-top));
		pointer-events: none;
		border-radius: 8px;
		background: color-mix(in srgb, currentcolor 10%, transparent);

		@media (prefers-reduced-motion: no-preference) {
			transition:
				transform 0.3s ease,
				width 0.3s ease,
				height 0.3s ease;
		}
	`),
])

export const TabsTrigger = styled(TabsPrimitive.Tab, [
	f.responsive(css`
		position: relative;
		z-index: 1;
		display: flex;
		align-items: center;
		flex-shrink: 0;
		gap: 8px;
		padding: 10px 16px;
		opacity: 0.6;
		border: none;
		border-radius: 8px;
		background: none;
		color: inherit;
		cursor: pointer;

		@media (prefers-reduced-motion: no-preference) {
			transition: opacity 0.3s ease;
		}

		&[data-active] {
			opacity: 1;
		}

		@media (hover: hover) {
			&:hover {
				opacity: 1;
			}
		}

		&[data-disabled] {
			opacity: 0.3;
			cursor: not-allowed;
		}

		/* inset, so the list's scroll clipping doesn't cut it off */
		&:focus-visible {
			outline: 2px solid currentcolor;
			outline-offset: -2px;
		}
	`),
])

/** the text style goes here, not on TabsTrigger, since capsize styles only work on text elements */
export const TabsTriggerLabel = styled("span", [
	f.responsive(css`
		${textStyles.p2};
		white-space: nowrap;
	`),
])

export const TabsPanel = styled(TabsPrimitive.Panel, [
	f.responsive(css`
		&:focus-visible {
			outline: 2px solid currentcolor;
			outline-offset: 4px;
		}
	`),
])
