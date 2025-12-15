import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "../config/firebase_config";
import { get_user_events } from "../config/volunteering_service_utils";
import { Link, useNavigate } from "react-router-dom";
import LoadingScreen from "../components/LoadingScreen";
import { useNavigation } from "../contexts/NavigationContext";
import Banner from "../components/general/Banner";
import { MagnifyingGlassIcon } from "@heroicons/react/20/solid";

export default function Featured() {
  const navigate = useNavigate();
  const [loading, set_loading] = useState(true);
  const [events, set_events] = useState([]);
  const [error, set_error] = useState(null);

  const { setNav } = useNavigation();

  //navigation bar
  useEffect(() => {
    setNav({
      showTop: true,
      showBottom: true,
      title: "Featured",
      leftButton: "filter",
      rightButton: "messages",
    });
  }, [setNav]);

  // example UI events (used when real events are empty)
  const exampleEvents = [
    {
      title: "Tree Planting",
      organisationName: "Green Park",
      startTime: "14th November • 9AM – 1PM",
      description: "Plant trees with a group of thirty!",
      location: "Green Park",
    },
    {
      title: "Food Drive",
      organisationName: "Helping Hands",
      startTime: "20th November • 10AM – 4PM",
      description: "Support your community by distributing food parcels.",
      location: "Town Hall",
    },
  ];

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigate("/");
        return;
      }
      load_events();
    });

    return () => unsubscribe();
  }, []);

  async function load_events() {
    try {
      const result = await get_user_events();
      const userData = result.data.tblUsers;

      if (!userData || userData.length === 0) {
        set_loading(false);
        return;
      }

      set_events([]); // force showing example cards for UI
    } catch (err) {
      set_error("Failed to load events.");
    }

    set_loading(false);
  }

  if (loading) return <LoadingScreen />;

  const displayEvents = events.length > 0 ? events : exampleEvents;

  return (
    <div className="p-4 bg-gray-100 min-h-screen space-y-4">
      {/* search bar */}
      <Link to="/search/organisation">
        <button className="w-full flex items-center justify-center bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-3 rounded-xl shadow">
          <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
          Search for Organisations
        </button>
      </Link>

      {/* title */}
      <h2 className="text-2xl font-bold text-gray-900">Featured Events</h2>

      {/* if using example events */}
      {events.length === 0 && (
        <Banner type="info">
          There are no featured events for your organisations. Showing examples below.
        </Banner>
      )}

      {/* event cards */}
      <div className="space-y-4">
        {displayEvents.map((event, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow p-4 flex flex-col border border-gray-200"
          >
            {/* organisation name */}
            <p className="text-green-700 font-semibold text-sm">
              {event.organisationName} | Volunteering
            </p>

            {/* event title */}
            <p className="text-lg font-bold mt-1">{event.title}</p>

            {/* date and location */}
            <p className="text-sm text-gray-600 mt-1">{event.startTime}</p>
            <p className="text-sm text-gray-600">{event.location}</p>

            {/* description */}
            <p className="text-gray-700 mt-2">{event.description}</p>

            {/* right-side Button */}
            <div className="flex justify-end mt-4">
              <button className="bg-green-400 hover:bg-green-500 text-white px-4 py-1.5 rounded-lg shadow">
                Register for Event
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
