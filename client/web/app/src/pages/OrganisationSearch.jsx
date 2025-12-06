import { useEffect, useState } from "react"
import { Link } from "react-router-dom";
import { get_organisations } from "../config/volunteering_service_utils";
import FormFieldError from "../errors/FormFieldError";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase_config";

export default function OrganisationSearch() {
    const navigate = useNavigate();
    const [organisations, set_organisations] = useState([]);
    const [filter_criteria, set_filter_criteria] = useState([]);

    const [error, set_error] = useState(null);
    const [user, set_user] = useState("");

    //TODO: decompose this UI into multiple components
    // Get the Current User. If they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                set_user(user);
                load_organisations();
            } else {
                // Navigate the user to the login screen if they are not signed in.
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate, auth]);

    /**
     * An asynchronous subroutine that gets the list of organisations from the database and sets
     * the corresponding array with their values.
     */
    async function load_organisations() {
        let organisations = [];
        try {
            const result = await get_organisations();
            organisations = result?.data.Organisations;
        } catch (error) {
            console.log(error.code)
            set_error({ page: `${error} Please Try Again.` })
        }
        set_organisations(organisations);
    }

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
            }));

        set_filter_criteria(sorted_org_types);
    }, [organisations]);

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

    /**
     * An array representing the filtered list of organisations.
     */
    const filtered_organisations = organisations.filter(org => {
        const active_filters = filter_criteria
            .filter(f => f.completed)
            .map(f => f.type);

        return active_filters.length === 0 || active_filters.includes(org.type);
    });

    return (
        <>
            <h1 className="header1">Organisation Search</h1>
            {error?.page ? (
                <FormFieldError message={error.page} />
            ) : (
                <>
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
                                        <tr className="table-row" key={organisation.organisationID}>
                                            <td>
                                                <Link to={`/search/organisation/${organisation.organisationID}`}>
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
                                            name={`filter-${criterion.type}`}
                                            id={`filter-${criterion.type}`}
                                            type="checkbox"
                                            checked={criterion.completed}
                                            onChange={e => toggle_filter(criterion.type, e.target.checked)}
                                        />
                                        <label htmlFor={`filter-${criterion.type}`}>{criterion.type} ({criterion.count})</label>
                                    </li>
                                )
                            })}
                        </ul>
                    </div></>
            )
            }

        </>
    )
}