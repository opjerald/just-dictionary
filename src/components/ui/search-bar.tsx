import { Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { PlaceholdersAndVanishInput } from "./placeholders-and-vanish-input.tsx";

interface DatamuseSuggestion {
	word: string;
	score: number;
}

function useWordSuggestions(query: string) {
	const [suggestions, setSuggestions] = useState<string[]>([]);

	useEffect(() => {
		if (query.trim().length < 2) {
			setSuggestions([]);
			return;
		}
		const timer = setTimeout(async () => {
			try {
				const res = await fetch(
					`https://api.datamuse.com/sug?s=${encodeURIComponent(query)}&max=6`,
				);
				const data: DatamuseSuggestion[] = await res.json();
				setSuggestions(data.map((d) => d.word).filter((w) => !w.includes(" ")));
			} catch {
				setSuggestions([]);
			}
		}, 250);
		return () => clearTimeout(timer);
	}, [query]);

	return suggestions;
}

function Highlight({ text, query }: { text: string; query: string }) {
	const idx = text.toLowerCase().indexOf(query.toLowerCase());
	if (!query || idx === -1) return <>{text}</>;
	return (
		<>
			<span className="text-foreground font-semibold">
				{text.slice(idx, idx + query.length)}
			</span>
			{text.slice(idx + query.length)}
		</>
	);
}

export interface SearchBarProps {
	placeholders: string[];
	initialValue?: string;
	onSubmit: (word: string) => void;
}

export function SearchBar({
	placeholders,
	initialValue,
	onSubmit,
}: SearchBarProps) {
	const [query, setQuery] = useState("");
	const [open, setOpen] = useState(false);
	const suggestions = useWordSuggestions(query);
	const containerRef = useRef<HTMLDivElement>(null);
	const suggestionRefs = useRef<(HTMLButtonElement | null)[]>([]);

	const shouldShow = open && suggestions.length > 0;

	const handleSubmit = (word: string) => {
		setOpen(false);
		setQuery("");
		onSubmit(word);
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const val = e.target.value;
		setQuery(val);
		setOpen(val.trim().length >= 2);
	};

	const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (!shouldShow) return;
		if (e.key === "ArrowDown") {
			e.preventDefault();
			suggestionRefs.current[0]?.focus();
		} else if (e.key === "Escape") {
			setOpen(false);
		}
	};

	const handleSuggestionKeyDown = (
		e: React.KeyboardEvent<HTMLButtonElement>,
		i: number,
	) => {
		if (e.key === "ArrowDown") {
			e.preventDefault();
			suggestionRefs.current[Math.min(i + 1, suggestions.length - 1)]?.focus();
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			if (i === 0) {
				containerRef.current?.querySelector("input")?.focus();
			} else {
				suggestionRefs.current[i - 1]?.focus();
			}
		} else if (e.key === "Escape") {
			setOpen(false);
			containerRef.current?.querySelector("input")?.focus();
		}
	};

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: no static element interactions
		<div
			ref={containerRef}
			className="relative w-full"
			onBlur={(e) => {
				if (!e.currentTarget.contains(e.relatedTarget as Node)) {
					setOpen(false);
				}
			}}
		>
			<Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-green-500 z-10" />
			<PlaceholdersAndVanishInput
				placeholders={placeholders}
				initialValue={initialValue}
				onChange={handleChange}
				onKeyDown={handleInputKeyDown}
				onSubmit={handleSubmit}
			/>

			<AnimatePresence>
				{shouldShow && (
					<motion.div
						initial={{ opacity: 0, y: -6, scale: 0.98 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -6, scale: 0.98 }}
						transition={{ duration: 0.15, ease: "easeOut" }}
						className="absolute top-full mt-2 w-full z-50 island-shell rounded-xl overflow-hidden py-1"
					>
						{suggestions.map((word, i) => (
							<button
								key={word}
								ref={(el) => {
									suggestionRefs.current[i] = el;
								}}
								type="button"
								onClick={() => handleSubmit(word)}
								onKeyDown={(e) => handleSuggestionKeyDown(e, i)}
								className="w-full px-5 py-2.5 text-left text-sm sm:text-base text-muted-foreground border-l-2 border-transparent hover:border-green-500 focus:border-green-500 hover:bg-white/60 dark:hover:bg-white/8 focus:bg-white/60 dark:focus:bg-white/8 hover:text-foreground focus:text-foreground focus:outline-none transition-all cursor-pointer"
							>
								<Highlight text={word} query={query} />
							</button>
						))}
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
