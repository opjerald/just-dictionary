import { createFileRoute, useRouter } from "@tanstack/react-router";
import { motion } from "motion/react";
import { SearchBar } from "#/components/ui/search-bar.tsx";

const DESC =
	"Search any word instantly and get its pronunciation, part of speech, definitions, examples, synonyms, and antonyms.";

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
			<div className="w-full flex flex-col items-center gap-4">
				<motion.h2
					className="z-10 mx-auto max-w-4xl text-center text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-linear-to-r from-green-500 to-primary bg-clip-text text-transparent pb-2"
					initial={{ opacity: 0, y: 24 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.7, ease }}
				>
					Just Dictionary
				</motion.h2>

				<motion.p
					className="relative z-10 mx-auto mt-2 max-w-xl text-center text-sm sm:text-base text-neutral-800 dark:text-neutral-500"
					initial={{ opacity: 0, y: 18 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, ease, delay: 0.12 }}
				>
					There is nothing really special about this page, this is just your
					simple, regular, everyday dictionary.
				</motion.p>

				<motion.div
					className="max-w-4xl w-full mt-2"
					initial={{ opacity: 0, y: 14 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, ease, delay: 0.22 }}
				>
					<SearchBar
						placeholders={placeholders}
						onSubmit={(word) =>
							router.navigate({ to: "/definition/$word", params: { word: word.toLowerCase() } })
						}
					/>
				</motion.div>
			</div>
		</div>
	);
}
