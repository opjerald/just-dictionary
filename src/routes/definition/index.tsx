import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/definition/")({
	beforeLoad: () => {
		throw redirect({
			to: "/",
		});
	},
});
