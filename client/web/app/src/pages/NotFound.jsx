import { defineElement } from "@lordicon/element";
import { Link, useNavigate } from "react-router-dom";

defineElement();




export default function NotFound() {

    const navigate = useNavigate();

    const lost_phrases = ["Oops! This page went off volunteering without us...",
        "Hmm... we can't seem to find this page",
        "Well, this is awkward... looks like this page wandered off",
        "Lost? Don't worry, even the best volunteers take wrong turns sometimes",
        "This page seems to have taken an unscheduled break",
        "Looks like this page is missing in action",
        "We've searched high and low, but this page is nowhere to be found",
        "Plot twist: this page doesn't exist",
        "Whoops! Someone moved the furniture around",
        "This page is playing hide and seek... and winning",
        "Nothing to see here... literally!",
        "Even we get lost sometimes",
        "This page called in sick today",
        "Looks like this page went for a wander",
        "Can't find this page, but we can find you ways to make a difference",
        "Wrong turn, but you're still on the right path",
        "This page doesn't exist, but amazing opportunities do",
        "Lost your way? Let's redirect that energy into something positive",
        "This page is missing, but your impact doesn't have to be",
        "Hmm... that's not supposed to be here",
        "Page not found, but hope not lost",
        "Looks like we hit a dead end",
        "Nothing here but good intentions",
        "This page took a detour"];
    const random_index = Math.floor(Math.random() * lost_phrases.length);
    const random_phrase = lost_phrases[random_index];

    return (
        <div className="flex items-center justify-center min-h-screen overflow-hidden">
            <div className="text-center">
                <lord-icon
                    src="https://cdn.lordicon.com/peyaelew.json"
                    trigger="in"
                    delay="20"
                    colors="primary:#101828,secondary:#00c951"
                    className="h-32 w-32 mb-4">
                </lord-icon>
                <h1 className="text-2xl font-bold mb-4">404</h1>
                <p>{random_phrase}</p>
                <Link to={'..'} onClick={(e) => {
                    e.preventDefault();
                    navigate(-1);
                }}
                    className="col-span-1">
                    <button className="mt-4 flex w-full justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
                        Navigate Back to Previous Page
                    </button>
                </Link>
            </div>
        </div>
    )
}