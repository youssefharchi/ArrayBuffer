/**
 * Splits an array into chunks of specified size
 * @param array - The array to chunk
 * @param size - The size of each chunk
 * @returns An array of chunks
 */
export function chunk<T>(array: T[], size: number): T[][] {
  if (size <= 0) throw new Error('Size must be greater than 0');
  const result: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

/**
 * Removes duplicate values from an array
 * @param array - The array to process
 * @param keyFn - Optional function to determine uniqueness
 * @returns Array with unique values
 */
export function unique<T>(array: T[], keyFn?: (item: T) => any): T[] {
  if (!keyFn) {
    return [...new Set(array)];
  }
  const seen = new Set();
  return array.filter(item => {
    const key = keyFn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * Randomly shuffles array elements
 * @param array - The array to shuffle
 * @returns A new shuffled array
 */
export function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}


/**
 * Gets n random elements from an array
 * @param array - The array to sample from
 * @param n - Number of elements to sample
 * @returns Array of sampled elements
 */
export function sample<T>(array: T[], n: number): T[] {
  if (n >= array.length) return shuffle(array);
  const shuffled = shuffle(array);
  return shuffled.slice(0, n);
}

/**
 * Groups array elements by a key or function result
 * @param array - The array to group
 * @param keyFn - Function or property name to group by
 * @returns Object with grouped elements
 */
export function groupBy<T>(
  array: T[],
  keyFn: ((item: T) => string | number) | keyof T
): Record<string, T[]> {
  const fn = typeof keyFn === 'function' ? keyFn : (item: T) => item[keyFn] as any;
  return array.reduce((result, item) => {
    const key = String(fn(item));
    if (!result[key]) result[key] = [];
    result[key].push(item);
    return result;
  }, {} as Record<string, T[]>);
}

/**
 * Splits array into two based on a predicate function
 * @param array - The array to partition
 * @param predicate - Function to test each element
 * @returns Tuple of [passing, failing] elements
 */
export function partition<T>(
  array: T[],
  predicate: (item: T, index: number) => boolean
): [T[], T[]] {
  const pass: T[] = [];
  const fail: T[] = [];
  array.forEach((item, index) => {
    if (predicate(item, index)) {
      pass.push(item);
    } else {
      fail.push(item);
    }
  });
  return [pass, fail];
}


/**
 * Removes all falsy values from an array
 * @param array - The array to compact
 * @returns Array without falsy values
 */
export function compact<T>(array: T[]): NonNullable<T>[] {
  return array.filter(Boolean) as NonNullable<T>[];
}

/**
 * Gets elements in first array that are not in the second
 * @param array - The first array
 * @param other - The array to compare against
 * @returns Array of difference
 */
export function difference<T>(array: T[], other: T[]): T[] {
  const otherSet = new Set(other);
  return array.filter(item => !otherSet.has(item));
}

/**
 * Gets elements present in both arrays
 * @param array - The first array
 * @param other - The second array
 * @returns Array of common elements
 */
export function intersection<T>(array: T[], other: T[]): T[] {
  const otherSet = new Set(other);
  return unique(array.filter(item => otherSet.has(item)));
}

/**
 * Sorts array by a key or function result
 * @param array - The array to sort
 * @param keyFn - Function or property name to sort by
 * @param order - Sort order (asc or desc)
 * @returns New sorted array
 */
export function sortBy<T>(
  array: T[],
  keyFn: ((item: T) => any) | keyof T,
  order: 'asc' | 'desc' = 'asc'
): T[] {
  const fn = typeof keyFn === 'function' ? keyFn : (item: T) => item[keyFn];
  const sorted = [...array].sort((a, b) => {
    const aVal = fn(a);
    const bVal = fn(b);
    if (aVal < bVal) return order === 'asc' ? -1 : 1;
    if (aVal > bVal) return order === 'asc' ? 1 : -1;
    return 0;
  });
  return sorted;
}

/**
 * Calculates the sum of array elements
 * @param array - The array of numbers or objects
 * @param keyFn - Optional function to extract number from objects
 * @returns Sum of all elements
 */
export function sum<T>(array: T[], keyFn?: (item: T) => number): number {
  if (!keyFn) {
    return (array as unknown as number[]).reduce((acc, val) => acc + val, 0);
  }
  return array.reduce((acc, item) => acc + keyFn(item), 0);
}

/**
 * Calculates the average of array elements
 * @param array - The array of numbers or objects
 * @param keyFn - Optional function to extract number from objects
 * @returns Average of all elements
 */
export function average<T>(array: T[], keyFn?: (item: T) => number): number {
  if (array.length === 0) return 0;
  return sum(array, keyFn) / array.length;
}

/**
 * Counts occurrences of each value or grouped by key
 * @param array - The array to count
 * @param keyFn - Optional function or property to group by
 * @returns Object with counts
 */
export function countBy<T>(
  array: T[],
  keyFn?: ((item: T) => string | number) | keyof T
): Record<string, number> {
  const fn = !keyFn
    ? (item: T) => String(item)
    : typeof keyFn === 'function'
    ? keyFn
    : (item: T) => item[keyFn] as any;

  return array.reduce((result, item) => {
    const key = String(fn(item));
    result[key] = (result[key] || 0) + 1;
    return result;
  }, {} as Record<string, number>);
}

/**
 * Gets the first n elements of an array
 * @param array - The array to process
 * @param n - Number of elements to take (default: 1)
 * @returns Array of first n elements
 */
export function first<T>(array: T[], n: number = 1): T[] {
  return array.slice(0, n);
}

/**
 * Gets the last n elements of an array
 * @param array - The array to process
 * @param n - Number of elements to take (default: 1)
 * @returns Array of last n elements
 */
export function last<T>(array: T[], n: number = 1): T[] {
  return array.slice(-n);
}
