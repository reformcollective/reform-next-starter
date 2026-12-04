import {
	Tabs,
	TabsIndicator,
	TabsList,
	TabsPanel,
	TabsTrigger,
	TabsTriggerLabel,
} from "app/components/Tabs"
import textStyles from "app/styles/text"
import { css, f, styled } from "library/styled"

import { tabItems } from "./dummyData"
import Specimen from "./Specimen"

function Example({ orientation }: { orientation: "horizontal" | "vertical" }) {
	return (
		<Tabs defaultValue="design" orientation={orientation}>
			<TabsList>
				<TabsIndicator />
				{tabItems.map(({ value, label, disabled }) => (
					<TabsTrigger key={value} value={value} disabled={disabled}>
						<TabsTriggerLabel>{label}</TabsTriggerLabel>
					</TabsTrigger>
				))}
			</TabsList>
			{tabItems.map(({ value, text }) => (
				<TabsPanel key={value} value={value}>
					<PanelText>{text}</PanelText>
				</TabsPanel>
			))}
		</Tabs>
	)
}

export default function TabsDemo() {
	return (
		<Wrapper>
			<Specimen label="Horizontal">
				<Example orientation="horizontal" />
			</Specimen>
			<Specimen label="Vertical">
				<Example orientation="vertical" />
			</Specimen>
		</Wrapper>
	)
}

const Wrapper = styled("div", [
	f.responsive(css`
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 60px;
		padding: 40px 0;
	`),
])

const PanelText = styled("p", [
	f.responsive(css`
		${textStyles.p1};
		margin: 0;
	`),
])
