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
export function apply_filters(items, criteria = [], key) {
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
    const item_count = {};

    // Count how many times each value of the specified key appears in the items array.
    // (The map/set stops any duplicates)
    for (const item of items) {
        const value = item[key];

        if (!value) return;

        // Set the counter to 0 if the key is not in the object; otherwise, increment it by 1.
        item_count[value] = (item_count[value] || 0) + 1;
    };

    // Create a new array of objects where each object has a type, count and completed status.
    const filter = Object.entries(item_count).map(([type, count]) => ({
        type,
        count,
        completed: false
    }));
    return filter;
}

/**
 * 
 * @param {Object} event An object event, which must contain one key:
 * - startTime {timestamp}: A timestamp representing the exact starting time of an event.
 * @returns Which date bucket the event starting time corresponds to.
 */
export function get_date_bucket(event) {
    const now = new Date();
    const start = new Date(event.startTime);

    if (start.toDateString() === now.toDateString()) return "Today";

    const diff_days = (start - now) / (1000 * 60 * 60 * 24);

    if (diff_days >= 0 && diff_days <= 7) return "This Week";
    
    if (
        start.getMonth() === now.getMonth() &&
        start.getFullYear() === now.getFullYear()
    ) return "Later This Month";

    if (start >= now) return "Upcoming";

    // Ignore past events as we don't want to make a filter of them
    return null;
}

export function generate_date_filter_criteria(events) {
    const buckets = {};

    events.forEach(event => {
        const bucket = event.date_bucket;

        // Ignore events with dates that don't fall into a bucket
        if (!bucket) return;

        buckets[bucket] = (buckets[bucket] || 0) + 1;

    });

    const order = ["Today", "This Week", "Later This Month", "Upcoming"];

    const filter = Object.entries(buckets).map(([type, count]) => ({
        type,
        count,
        completed: false
    }))
    .sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type)); // sort into standard order

    return filter;
}

export function filter_by_date(events, criteria) {
    const active = criteria.filter(f => f.completed).map(f => f.type);

    if (active.length === 0) return events;

    const now = new Date();

    // Filter the criteria
    const filtered = events.filter(event => {
        const start = new Date(event.startTime);

        return active.some(filter => {
            if (filter === "Today") {
                return start.toDateString() === now.toDateString();
            }
            if (filter === "This Week") {
                const diffDays = (start - now) / (1000 * 60 * 60 * 24);
                return diffDays >= 0 && diffDays <= 7;
            }
            if (filter === "This Month") {
                return (
                    start.getMonth() === now.getMonth() &&
                    start.getFullYear() === now.getFullYear()
                );
            }
            if (filter === "Upcoming") {
                return start >= now;
            }
            return false;
        });
    });
}
