import { createFileRoute, useRouter } from "@tanstack/react-router";
import { motion } from "motion/react";
import { SearchBar } from "#/components/ui/search-bar.tsx";

const DESC =
	"Definitions, pronunciations, synonyms, and examples — for every word.";

export const Route = createFileRoute("/")({
	component: Home,
	head: () => ({
		meta: [
			{ title: "Just Dictionary — Look Up Any Word" },
			{ name: "description", content: DESC },
			{ property: "og:title", content: "Just Dictionary — Look Up Any Word" },
			{ property: "og:description", content: DESC },
			{ name: "twitter:title", content: "Just Dictionary — Look Up Any Word" },
			{ name: "twitter:description", content: DESC },
		],
	}),
});

const placeholders = [
	'"Pneumonoultramicroscopicsilicovolcanoconiosis"',
	'"Hippopotomonstrosesquippedaliophobia"',
	'"Supercalifragilisticexpialidocious"',
	'"Pseudopseudohypoparathyroidism"',
	'"Floccinaucinihilipilification"',
];

const ease = [0.16, 1, 0.3, 1] as const;

function Home() {
	const router = useRouter();

	return (
		<div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4">
			<div className="w-full flex flex-col items-center">
				<motion.div
					className="mb-8 rounded-full px-4 py-1.5 z-10"
					style={{
						background: "var(--chip-bg)",
						border: "1px solid var(--chip-line)",
					}}
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, ease }}
				>
					<span className="island-kicker">Your everyday dictionary</span>
				</motion.div>

				<motion.h1
					className="display-title z-10 mx-auto max-w-3xl text-center text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none tracking-tight mb-5"
					initial={{ opacity: 0, y: 24 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.7, ease, delay: 0.08 }}
				>
					<span className="text-green-500 font-medium">
						Just
					</span>{" "}
					<span className="text-(--sea-ink) font-bold">
						Dictionary
					</span>
				</motion.h1>

				<motion.p
					className="relative z-10 mx-auto mb-10 max-w-sm text-center text-sm sm:text-base"
					style={{ color: "var(--sea-ink-soft)" }}
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, ease, delay: 0.16 }}
				>
					Definitions, pronunciations, synonyms, and examples — all in one
					place.
				</motion.p>

				<motion.div
					className="max-w-2xl w-full"
					initial={{ opacity: 0, y: 12 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, ease, delay: 0.26 }}
				>
					<SearchBar
						placeholders={placeholders}
						onSubmit={(word) =>
							router.navigate({
								to: "/definition/$word",
								params: { word: word.toLowerCase() },
							})
						}
					/>
				</motion.div>
			</div>
		</div>
	);
}
