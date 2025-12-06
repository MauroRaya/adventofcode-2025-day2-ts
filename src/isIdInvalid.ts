export function isIdInvalid(id: number): boolean {
    const string: string = id.toString();

    if (string.length % 2 !== 0)
        return false;

    var left: number = 0;
    var right: number = string.length / 2;

    while (right < string.length) {
        if (string[left] !== string[right]) {
            return false;
        }

        left++;
        right++;
    }

    return true;
}