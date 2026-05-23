import { TanStackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { BackgroundRippleEffect } from "#/components/ui/background-ripple-effect.tsx";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "Just Dictionary" },
			{
				name: "description",
				content:
					"A clean, fast dictionary. Look up any word for its pronunciation, definitions, synonyms, antonyms, and origin.",
			},
			{ name: "robots", content: "index, follow" },
			// Open Graph defaults
			{ property: "og:site_name", content: "Just Dictionary" },
			{ property: "og:type", content: "website" },
			{
				property: "og:title",
				content: "Just Dictionary",
			},
			{
				property: "og:description",
				content:
					"A clean, fast dictionary. Look up any word for its pronunciation, definitions, synonyms, antonyms, and origin.",
			},
			// Twitter defaults
			{ name: "twitter:card", content: "summary" },
			{ name: "twitter:title", content: "Just Dictionary" },
			{
				name: "twitter:description",
				content:
					"A clean, fast dictionary. Look up any word for its pronunciation, definitions, synonyms, antonyms, and origin.",
			},
		],
		links: [
			{ rel: "stylesheet", href: appCss },
		],
	}),
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>
			<body className="wrap-anywhere">
				<BackgroundRippleEffect />
				{children}
				<TanStackDevtools
					config={{
						position: "bottom-right",
					}}
					plugins={[
						{
							name: "Tanstack Router",
							render: <TanStackRouterDevtoolsPanel />,
						},
					]}
				/>
				<Scripts />
			</body>
		</html>
	);
}
