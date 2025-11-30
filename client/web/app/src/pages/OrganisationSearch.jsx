import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

export default function OrganisationSearch() {
    const [organisations, set_organisations] = useState([]);

    useEffect(() => {
        // load dummy data once
        // TODO: change id to organisation_id
        set_organisations([
            { id: crypto.randomUUID(), name: "St John Ambulance", type: "First Aid" },
            { id: crypto.randomUUID(), name: "British Red Cross", type: "Emergency Relief" },
            { id: crypto.randomUUID(), name: "DHSA", type: "Emergency Relief" },
        ]);
    }, []);

    // 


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
                        {organisations.map(organisation => {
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
            <br/>
            <div className="Filter">
                <h2 className="header2">Filter</h2>
                <h3 className="header3">Organisation Type</h3>
                <ul>
                    <li>
                        <label htmlFor="filter-criterion">Filter Criterion</label>
                        <input
                            name="filter-criterion"
                            type="checkbox"
                        />
                    </li>
                </ul>
            </div>
        </>
    )
}