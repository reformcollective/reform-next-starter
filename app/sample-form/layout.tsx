import { testPagesEnabled } from "app/lib/testPages"
import { notFound } from "next/navigation"

export default function TestPageLayout({ children }: { children: React.ReactNode }) {
	if (!testPagesEnabled) notFound()

	return children
}
