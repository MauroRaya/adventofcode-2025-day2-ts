import type { Range } from "./Range.ts";

export function getStartAndEndFromRange(range: string): Range {
    const index: number = range.indexOf('-');

    const start: number = parseInt(range.slice(0, index));
    const end: number = parseInt(range.slice(index + 1));

    return { start, end };
}