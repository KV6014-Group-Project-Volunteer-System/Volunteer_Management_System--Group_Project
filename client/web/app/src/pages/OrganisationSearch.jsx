import { useEffect, useState } from "react"
import { Link } from "react-router-dom";
import { get_organisations } from "../config/volunteering_service_utils";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase_config";
import { DynamicFilter } from "../components/DynamicFilter";
import { apply_filters, generate_filter_criteria } from "../utils/filtering";
import RenderError from "../errors/RenderError";
import LoadingScreen from "../components/LoadingScreen";
import { useNavigation } from "../contexts/NavigationContext";
import Banner from "../components/general/Banner";

export default function OrganisationSearch() {
    const navigate = useNavigate();
    const [organisations, set_organisations] = useState([]);
    const [filter_criteria, set_filter_criteria] = useState([]);
    const [sort_order, set_sort_order] = useState("asc"); 


    const [loading_user, set_loading_user] = useState(true);
    const [loading_organisations, set_loading_organisations] = useState(true);
    const [error, set_error] = useState(null);
    const [user, set_user] = useState("");

    const { setNav } = useNavigation();

    useEffect(() => {
        setNav({
            showTop: true,
            showBottom: true,
            title: "Organisation Search", // Use Null to display org name / logo
            leftButton: "back",
            rightButton: null,
        });
    }, [setNav]);

    // Get the Current User. If they are not signed in, navigate them to the login page.
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                set_loading_user(true);
                set_user(user);
                load_organisations();
                set_loading_user(false);
            } else {
                // Navigate the user to the login screen if they are not signed in.
                navigate("/");
            }
        });

        return () => unsubscribe();
    }, [navigate]);

    /**
     * An asynchronous subroutine that gets the list of organisations from the database and sets
     * the corresponding array with their values.
     */
    async function load_organisations() {
        set_loading_organisations(true);
        let organisations = [];
        try {
            const result = await get_organisations();
            organisations = result?.data.Organisations;
        } catch (error) {
            set_error({ page: `${error} Please Try Again.` })
        }
        set_organisations(organisations);
        set_loading_organisations(false);
    }

    /**
     * Whenever the list of organisations changes, create filter criteria based
     * on each organisation's "type"
     */
    useEffect(() => {
        set_filter_criteria(generate_filter_criteria(organisations, "type"));
    }, [organisations]);

    let filtered_organisations = apply_filters(organisations, filter_criteria, "type");

    filtered_organisations = filtered_organisations.sort((a, b) => {
        return sort_order === "asc"
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name);
    });

    if (loading_user || loading_organisations) return <LoadingScreen />;

    return (
        <>
            {RenderError(error, "page")}
            <>
                {organisations.length === 0 && <Banner type="warning"> No Organisations are listed or match your criteria</Banner>}
                <ul role="list">
                    {filtered_organisations.map(organisation => (
                        <li key={organisation.organisationID} className="flex items-center justify-between gap-x-6 py-5 border-b border-gray-300">
                            <div className="min-w-0">
                                <div className="flex items-start gap-x-3">
                                    <p className="text-sm/6 font-semibold text-gray-900">{organisation.name}</p>
                                </div>
                                <div className="mt-1 flex items-center gap-x-2 text-xs/5 text-gray-500">
                                    <p className="whitespace-nowrap">
                                        {organisation.type}
                                    </p>
                                    <svg viewBox="0 0 2 2" className="size-0.5 fill-current">
                                        <circle r={1} cx={1} cy={1} />
                                    </svg>
                                    <p className="truncate">Created on {new Date(organisation.dateCreated).toLocaleDateString()}</p>
                                </div>
                            </div>
                            <div className="flex flex-none items-center gap-x-4">
                                <Link to={`/search/organisation/${organisation.organisationID}`}
                                    className="text-center rounded-md bg-white px-2.5 py-1.5 text-sm font-semibold text-gray-900 shadow-xs inset-ring inset-ring-gray-300 hover:bg-gray-50"
                                >
                                    View <br className="block sm:hidden" /> Organisation
                                </Link>
                            </div>
                        </li>
                    ))}
                </ul>
                <br />
                <h2 className="pb-2">Filters</h2>
                <fieldset>
                    <legend className="text-base font-semibold text-gray-900">Organisation Type</legend>
                    <div className="mt-4 divide-y divide-gray-200 border-t border-b border-gray-200">
                        <DynamicFilter filter_criteria={filter_criteria} set_filter_criteria={set_filter_criteria} />
                    </div>
                </fieldset>
                <div className="my-4">
                    <h2 className="text-lg font-semibold">Sort By</h2>
                    <div className="flex gap-4">
                        <label className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="sort_order"
                                value="asc"
                                checked={sort_order === "asc"}
                                onChange={() => set_sort_order("asc")}
                            />
                            A-Z
                        </label>
                        <label className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="sort_order"
                                value="desc"
                                checked={sort_order === "desc"}
                                onChange={() => set_sort_order("desc")}
                            />
                            Z-A
                        </label>
                    </div>
                </div>
            </>
        </>
    )
}