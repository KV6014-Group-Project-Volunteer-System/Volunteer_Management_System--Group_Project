/**
 * Filters an array of items based on a set of criteria.
 * 
 * @param {Array<object>} items An array of objects you want to filter.
 * @param {Array<object>} criteria An array of filter criteria objects.
 * Each object should include:
 * - type {String}: The value to filter by.
 * - completed {Boolean}: A boolean value indicating whether the filter is active.
 *  
 * @param {String} key The property name in each item to check against the active criteria. 
 * 
 * @returns {Array} A new array containing only the items that match at least one active criterion.
 *   If no criteria are active, however, all items are returned.
 */
export function apply_filters(items, criteria, key) {
    // Get which current filters are active
    const active = criteria
        .filter(f => f.completed)
        .map(f => f.type);

    // If there is no active filter, return everything
    if (active.length === 0) return items;

    // Otherwise, keep only the items whose key is in the active filter 
    return items.filter(item => active.includes(item[key]));
}

export function generate_filter_criteria(items, key) {
    const count_map = new Map();

    // Count how many times each value of the specified key appears in the items array.
    // (The map/set stops any duplicates)
    items.forEach(item => {
        if (!item[key]) return;

        count_map.set(item[key], (count_map.get(item[key]) || 0) + 1);
    });

    // Create a new array of objects where each object has a type, count and completed status.
    const filter = [...count_map.entries()]
        .map(([type, count]) => ({
            type,
            count,
            completed: false
        }));
    return filter;
}