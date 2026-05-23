import { createServerFn } from "@tanstack/react-start";
import type { Definition, NoDefinition } from "../../type";

const API_URL = "https://api.dictionaryapi.dev/api/v2/entries/en";

export const getDefinitionFn = createServerFn({ method: "GET" })
	.inputValidator((word: string) => word)
	.handler(async ({ data: word }) => {
		const response = await fetch(`${API_URL}/${word}`);
		const data = await response.json();

		if (Array.isArray(data)) {
			return data[0] as Definition;
		}
		return data as NoDefinition;
	});
