"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

function useIsMounted() {
	return useSyncExternalStore(
		() => () => {},
		() => true,
		() => false,
	);
}

const OPTIONS = [
	{ value: "light", icon: "light_mode" },
	{ value: "dark", icon: "dark_mode" },
	{ value: "system", icon: "computer" },
] as const;

export default function ThemeToggle() {
	const { theme, setTheme } = useTheme();
	const isMounted = useIsMounted();

	if (!isMounted) return <div className="w-22 h-9" />;

	return (
		<div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
			{OPTIONS.map((opt) => (
				<button
					key={opt.value}
					onClick={() => setTheme(opt.value)}
					aria-label={opt.value}
					className={`p-1.5 rounded-md transition-all ${
						theme === opt.value
							? "bg-white dark:bg-slate-600 shadow text-primary"
							: "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
					}`}
				>
					<span className="material-symbols-outlined text-[18px]">
						{opt.icon}
					</span>
				</button>
			))}
		</div>
	);
}
