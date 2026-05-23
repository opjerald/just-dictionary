/** biome-ignore-all lint/suspicious/noArrayIndexKey: "" */
/** biome-ignore-all lint/style/noNonNullAssertion: "" */

import { createFileRoute, useRouter } from "@tanstack/react-router";
import { Volume2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SearchBar } from "#/components/ui/search-bar.tsx";
import { getDefinitionFn } from "#/server/disctionary.ts";

export const Route = createFileRoute("/definition/$word")({
	component: Word,
	loader: async ({ params }) => {
		return await getDefinitionFn({ data: params.word });
	},
	head: ({ loaderData, params }) => {
		// Word not found — keep out of search indexes
		if (!loaderData || "title" in loaderData) {
			return {
				meta: [
					{ title: `"${params.word}" not found | Just Dictionary` },
					{ name: "robots", content: "noindex, nofollow" },
				],
			};
		}

		const firstMeaning = loaderData.meanings?.[0];
		const partOfSpeech = firstMeaning?.partOfSpeech ?? "";
		const firstDef = firstMeaning?.definitions?.[0]?.definition ?? "";
		const description = `${loaderData.word}${partOfSpeech ? ` (${partOfSpeech})` : ""}: ${firstDef}`.slice(0, 155);
		const title = `${loaderData.word} - Just Dictionary`;

		return {
			meta: [
				{ title },
				{ name: "description", content: description },
				{ property: "og:title", content: title },
				{ property: "og:description", content: description },
				{ property: "og:type", content: "article" },
				{ name: "twitter:title", content: title },
				{ name: "twitter:description", content: description },
			],
		};
	},
});

const ease = [0.16, 1, 0.3, 1] as const;

const fadeUp = (delay = 0) => ({
	initial: { opacity: 0, y: 20 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.55, ease, delay },
});

function Word() {
	const data = Route.useLoaderData();
	const { word } = Route.useParams();
	const router = useRouter();

	const searchBar = (
		<motion.div className="w-full" {...fadeUp(0)}>
			<SearchBar
				placeholders={["Search", "Some", "Words", "Here"]}
				initialValue={word}
				onSubmit={(newWord) =>
					router.navigate({
						from: "/definition/$word",
						to: "/definition/$word",
						params: { word: newWord.toLowerCase() },
						replace: true,
					})
				}
			/>
		</motion.div>
	);

	return (
		<AnimatePresence mode="wait">
			<motion.div
				key={word}
				className="relative z-10 w-full"
				exit={{ opacity: 0, y: -10, transition: { duration: 0.15, ease: "easeIn" } }}
			>
				<div className="max-w-4xl mx-auto w-full px-4 py-6 sm:py-10 flex flex-col gap-5 sm:gap-8">
					{searchBar}

					{"title" in data ? (
						<motion.div
							className="island-shell rounded-xl p-8 sm:p-12 flex flex-col items-center gap-4 text-center"
							initial={{ opacity: 0, scale: 0.97, y: 16 }}
							animate={{ opacity: 1, scale: 1, y: 0 }}
							transition={{ duration: 0.55, ease, delay: 0.1 }}
						>
							<h2 className="text-2xl uppercase sm:text-3xl font-bold bg-linear-to-r from-green-500 to-(--sea-ink) bg-clip-text text-transparent">
								{data.title}
							</h2>
							<p className="text-muted-foreground text-sm sm:text-base max-w-md">
								{data.message}
							</p>
							<p className="text-xs sm:text-sm text-muted-foreground opacity-70">
								{data.resolution}
							</p>
						</motion.div>
					) : (
						<>
							{/* Word header */}
							<motion.div className="flex flex-col gap-1 sm:gap-2" {...fadeUp(0.08)}>
								<div className="flex items-center gap-3 sm:gap-4 flex-wrap">
									<h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-linear-to-r from-green-500 to-(--sea-ink) bg-clip-text text-transparent display-title pb-2">
										{data.word}
									</h1>
									{data.phonetics?.find((p) => p.audio) && (
										<motion.button
											type="button"
											onClick={() =>
												new Audio(data.phonetics.find((p) => p.audio)!.audio!).play()
											}
											className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full island-shell cursor-pointer"
											style={{ color: "var(--lagoon-deep)" }}
											aria-label="Play pronunciation"
											initial={{ opacity: 0, scale: 0.8 }}
											animate={{ opacity: 1, scale: 1 }}
											transition={{ duration: 0.4, ease, delay: 0.18 }}
											whileHover={{ scale: 1.1 }}
											whileTap={{ scale: 0.93 }}
										>
											<Volume2 size={18} className="sm:hidden" />
											<Volume2 size={22} className="hidden sm:block" />
										</motion.button>
									)}
								</div>
								{data.phonetic && (
									<p className="text-base sm:text-xl text-muted-foreground">
										{data.phonetic}
									</p>
								)}
							</motion.div>

							{/* Meanings */}
							<div className="flex flex-col gap-4 sm:gap-5 pb-6 sm:pb-10">
								{data.meanings?.map((meaning, i) => (
									<motion.div
										key={i}
										className="island-shell rounded-xl p-4 sm:p-6 flex flex-col gap-3 sm:gap-4"
										{...fadeUp(0.14 + i * 0.07)}
									>
										<p className="island-kicker">{meaning.partOfSpeech}</p>
										<ol className="flex flex-col gap-3 sm:gap-4">
											{meaning.definitions.map((def, j) => (
												<li key={j} className="flex gap-2 sm:gap-3 text-sm sm:text-base">
													<span className="text-muted-foreground shrink-0 tabular-nums">
														{j + 1}.
													</span>
													<div className="flex flex-col gap-1">
														<span>{def.definition}</span>
														{def.example && (
															<p className="text-xs sm:text-sm text-muted-foreground italic">
																"{def.example}"
															</p>
														)}
														{def.synonyms?.length > 0 && (
															<p className="text-xs sm:text-sm">
																<span className="island-kicker mr-1">Synonyms</span>
																{def.synonyms.join(", ")}
															</p>
														)}
														{def.antonyms?.length > 0 && (
															<p className="text-xs sm:text-sm">
																<span className="island-kicker mr-1">Antonyms</span>
																{def.antonyms.join(", ")}
															</p>
														)}
													</div>
												</li>
											))}
										</ol>
									</motion.div>
								))}

								{data.origin && (
									<motion.div
										className="island-shell rounded-xl p-4 sm:p-6 flex flex-col gap-2"
										{...fadeUp(0.14 + (data.meanings?.length ?? 0) * 0.07)}
									>
										<p className="island-kicker">Origin</p>
										<p className="text-sm sm:text-base">{data.origin}</p>
									</motion.div>
								)}
							</div>

							{/* Structured data */}
							<script
								type="application/ld+json"
								// biome-ignore lint/security/noDangerouslySetInnerHtml: structured data for SEO
								dangerouslySetInnerHTML={{
									__html: JSON.stringify({
										"@context": "https://schema.org",
										"@type": "DefinedTerm",
										name: data.word,
										description:
											data.meanings?.[0]?.definitions?.[0]?.definition,
										inDefinedTermSet: {
											"@type": "DefinedTermSet",
											name: "Just Dictionary",
										},
									}),
								}}
							/>
						</>
					)}
				</div>
			</motion.div>
		</AnimatePresence>
	);
}
