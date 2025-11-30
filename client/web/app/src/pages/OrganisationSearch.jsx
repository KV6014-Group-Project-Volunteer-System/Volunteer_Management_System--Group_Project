import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

export default function OrganisationSearch() {
    const [organisations, set_organisations] = useState([]);
    const [filter_criteria, set_filter_criteria] = useState([]);

    useEffect(() => {
        // load dummy data once
        // TODO: change id to organisation_id
        set_organisations([
            { id: crypto.randomUUID(), name: "St John Ambulance", type: "First Aid" },
            { id: crypto.randomUUID(), name: "British Red Cross", type: "Emergency Relief" },
            { id: crypto.randomUUID(), name: "DHSA", type: "Emergency Relief" },
        ]);


        // set_filter_criteria([
        //     { id: crypto.randomUUID(), title: "First Aid", completed: false }
        // ])
    }, []);

    // Dynamically get the filter criteria
    useEffect(() => {
        const org_type_count = new Map();

        organisations.forEach(org => {
            if (!org.type) return;

            org_type_count.set(org.type, (org_type_count.get(org.type) || 0) + 1);
        });

        const sorted_org_types = [...org_type_count.entries()]
            .map(([type, count]) => ({
                type,
                count,
                completed: false
            }))
            .sort((a, b) => a.type.localeCompare(b.type));

        set_filter_criteria(sorted_org_types);
    }, [organisations]);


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
    
    const filtered_organisations = organisations.filter(org => {
        const active_filters = filter_criteria
            .filter(f => f.completed)
            .map(f => f.type);

        return active_filters.length === 0 || active_filters.includes(org.type);
    });


    //TODO: add user handling

    return (
        <>
            <h1 className="header1">Organisation Search</h1>
            <div className="table">
                {organisations.length === 0 && "No Organisations are listed or match your criteria"}
                <table className="table table-organisation-search">
                    <thead className="table-header">
                        <tr className="table-row header">
                            <th>Name</th>
                            <th>Type</th>
                        </tr>
                    </thead>
                    <tbody className="table-body">
                        {filtered_organisations.map(organisation => {
                            return (
                                <tr className="table-row" key={organisation.id}>
                                    <td>
                                        <Link to={`/search/organisation/${organisation.id}`}>
                                            {organisation.name}
                                        </Link>
                                    </td>
                                    <td>{organisation.type}</td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
            <br />
            <div className="Filter">
                <h2 className="header2">Filter</h2>
                <h3 className="header3">Organisation Type</h3>
                <ul>
                    {filter_criteria.length === 0 && "There are no organisations listed."}
                    {filter_criteria.map(criterion => {
                        return (
                            <li key={criterion.type}>                                
                                <input
                                    name="filter-criterion"
                                    type="checkbox"
                                    checked={criterion.completed}
                                    onChange={e => toggle_filter(criterion.type, e.target.checked)}
                                />
                                <label htmlFor={`filter-${criterion.type}`}>{criterion.type} ({criterion.count})</label>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </>
    )
}