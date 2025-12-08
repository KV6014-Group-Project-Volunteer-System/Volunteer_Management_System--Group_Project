import { useEffect, useState } from "react"
import { Link } from "react-router-dom";
import { get_organisations } from "../config/volunteering_service_utils";
import FormFieldError from "../errors/FormFieldError";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase_config";
import { DynamicFilter } from "../components/DynamicFilter";
import { apply_filters, generate_filter_criteria } from "../utils/filtering";
import RenderError from "../errors/RenderError";
import LoadingScreen from "../components/LoadingScreen";
import { useNavigation } from "../contexts/NavigationContext";

export default function OrganisationSearch() {
    const navigate = useNavigate();
    const [organisations, set_organisations] = useState([]);
    const [filter_criteria, set_filter_criteria] = useState([]);
    const [loading, set_loading] = useState(true);

    const [error, set_error] = useState(null);
    const [user, set_user] = useState("");

    const { setNav } = useNavigation();

    useEffect(() => {
        setNav({
            showTop: true,
            showBottom: true,
            title: "Organization Search", // Use Null to display org name / logo
            leftButton: "back",
            rightButton: null,
        });
    }, [setNav]);

    //TODO: decompose this UI into multiple components
    // Get the Current User. If they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                set_loading(true);
                set_user(user);
                load_organisations();
                set_loading(false);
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
            set_error({ page: `${error} Please Try Again.` })
        }
        set_organisations(organisations);
    }

    /**
     * Whenever the list of organisations changes, create filter criteria based
     * on each organisation's "type"
     */
    useEffect(() => {
        set_filter_criteria(generate_filter_criteria(organisations, "type"));
    }, [organisations]);

    const filtered_organisations = apply_filters(organisations, filter_criteria, ["type"]);

    if (loading) return <LoadingScreen />;

    return (
        <>
            <h1 className="header1">Organisation Search</h1>
            {RenderError(error, "page")}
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
                        <DynamicFilter filter_criteria={filter_criteria} set_filter_criteria={set_filter_criteria} />
                    </ul>
                </div></>



        </>
    )
}