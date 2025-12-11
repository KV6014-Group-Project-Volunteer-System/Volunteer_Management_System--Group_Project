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
            {filter_criteria.map(criterion => (
                <div key={criterion.type} className="relative flex gap-3 py-4">
                    <div className="min-w-0 flex-1 text-sm/6">
                        <label htmlFor={`filter-${criterion.type}`} className="font-medium text-gray-900 select-none">{criterion.type} ({criterion.count})</label>
                    </div>
                    <div className="flex h-6 shrink-0 items-center">
                        <div className="group grid size-4 grid-cols-1">
                            <input
                                checked={criterion.completed}
                                name={`filter-${criterion.type}`}
                                id={`filter-${criterion.type}`}
                                type="checkbox"
                                onChange={e => toggle_filter(criterion.type, e.target.checked)}
                                className="col-start-1 row-start-1 appearance-none rounded-sm border border-gray-300 bg-white checked:border-indigo-600 checked:bg-indigo-600 indeterminate:border-indigo-600 indeterminate:bg-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:border-gray-300 disabled:bg-gray-100 disabled:checked:bg-gray-100 forced-colors:appearance-auto"
                            />
                            <svg
                                fill="none"
                                viewBox="0 0 14 14"
                                className="pointer-events-none col-start-1 row-start-1 size-3.5 self-center justify-self-center stroke-white group-has-disabled:stroke-gray-950/25"
                            >
                                <path
                                    d="M3 8L6 11L11 3.5"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="opacity-0 group-has-checked:opacity-100"
                                />
                                <path
                                    d="M3 7H11"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="opacity-0 group-has-indeterminate:opacity-100"
                                />
                            </svg>
                        </div>
                    </div>
                </div>
            )
            )
            }
        </>
    )
}