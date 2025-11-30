export default function OrganisationSearch() {

    return (
        <>
            <h1 className="header1">Organisation Search</h1>
            <div className="table">
                <table className="table table-organisation-search">
                    <thead className="table-header">
                        <tr className="table-row header">
                            <th>Name</th>
                            <th>Type</th>
                        </tr>
                    </thead>
                    <tbody className="table-body">
                        <tr className="table-row">
                            <td className="table-row-name" name="organisation-name">
                                St John Ambulance
                            </td>
                            <td className="table-row-type" name="organisation-type">
                                First Aid
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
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