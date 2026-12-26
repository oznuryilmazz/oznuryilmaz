import type { Plural } from "./en";

export const count = (n: number, [one, other]: Plural) => `${n} ${n === 1 ? one : other}`;
export const fill = (text: string, values: Record<string, string>) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
