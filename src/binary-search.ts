
export function binarySearch(
    values: number[],
    target: number
): number | undefined {

    let left = 0;
    let right = values.length - 1;

    while (left <= right) {
        const middle = Math.floor((left + right) / 2);

        if (values[middle] === target) {
            return middle;
        } else if (values[middle] < target) {
            left = middle + 1;
        } else {
            right = middle - 1;
        }
    }

    return undefined;
}
