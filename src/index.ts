import { readFileSync } from "fs";
import { getStartAndEndFromRange } from "./getStartAndEndFromRange.js";
import { isIdInvalid } from "./isIdInvalid.js";
import type { Range } from "./Range.ts";

function main() {
    var sum: number = 0;

    const data: string = readFileSync('ids.txt', 'utf-8');
    const ranges: string[] = data.split(',');

    for (const range of ranges) {
        const { start, end }: Range = getStartAndEndFromRange(range);

        for (var id = start; id <= end; id++) {
            if (isIdInvalid(id)) sum += id;
        }
    }

    console.log(sum);
}

main();