export default function OrganisationSearch() {

    return (
        <>
            <h1 className="header1">Organisation Search</h1>
            <div>
                <table className="table table-organisation-search">
                    <thead className="table-header">
                        <tr className="table-row header">
                            <th>Name</th>
                            <th>Type</th>
                        </tr>
                    </thead>
                    <tbody className="table-body">
                        <tr className="table-row">
                            <td>
                                St John Ambulance
                            </td>
                            <td>
                                First Aid
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}