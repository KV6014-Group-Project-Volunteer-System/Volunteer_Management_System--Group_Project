/**
 * 
 * @param {Array} filter_criteria 
 * An array of filter criteria objects. Each object should contain 3 keys:
 * - type {string}: The unique string name of the filter criterion.
 * - count {number?}: (Optional) The number of times that criterion appears.
 * - completed {boolean}: Whether the checkbox is currently checked.
 * 
 *  @param {Function} set_filter_criteria
 *  A React state setter used to update the filter criteria array when a
 *   checkbox is toggled.
 * 
 * @returns {JSX.Element}
 */
export function DynamicFilter({ filter_criteria, set_filter_criteria }) {

    /**
     * A subroutine that captures the current state of each checkbox.
     * 
     * @param {string} target_type A string representing the organisation type the filter is attempting to filter by.
     * @param {boolean} completed A boolean value representing the current state of the checkbox.
     * True means the checkbox is checked; false means otherwise.
     * 
     * @returns {void}
     */
    function toggle_filter(target_type, completed) {
        set_filter_criteria(filter_criteria => {
            return filter_criteria.map(criterion => {
                if (criterion.type === target_type) {
                    return { ...criterion, completed }
                }

                return criterion
            })
        })

    }

    return (
        <>
            {filter_criteria.map(criterion => {
                return (
                    <li key={criterion.type}>
                        <input
                            name={`filter-${criterion.type}`}
                            id={`filter-${criterion.type}`}
                            type="checkbox"
                            checked={criterion.completed}
                            onChange={e => toggle_filter(criterion.type, e.target.checked)}
                        />
                        <label htmlFor={`filter-${criterion.type}`}>{criterion.type} ({criterion.count})</label>
                    </li>
                )
            })
            }
        </>
    )
}