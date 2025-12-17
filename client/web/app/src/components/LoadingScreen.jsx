import { defineElement } from "@lordicon/element";

defineElement();


export default function LoadingScreen() {
    const loading_phrases = ["Connecting kindness in 3... 2... 1...",
        "Warming up the good vibes.",
        "Gathering amazing opportunities just for you.",
        "Sprinkling some community magic.",
        "Finding ways to make a difference.",
        "Loading your next adventure in giving.",
        "Preparing to change the world, one volunteer at a time.",
        "Brewing up some positive impact.",
        "Rounding up the do-gooders.",
        "Unleashing your inner superhero.",
        "Charging up your helping hands.",
        "Dusting off the volunteer cape.",
        "Summoning the community spirit.",
        "Mixing up a batch of awesome.",
        "Activating volunteer mode.",
        "Putting on our matching-making hat.",
        "Finding your perfect match.",
        "Mapping out local impact opportunities.",
        "Connecting helpers with hope.",
        "Building bridges in your community.",
        "Discovering where you're needed most.",
        "Unlocking new ways to contribute.",
        "Searching for your calling.",
        "Good things loading.",
        "Making magic happen.",
        "Change incoming.",
        "Almost there, hero.",
        "Preparing something special.",
        "Hold tight, impact loading.",
        "Just a moment of patience for a lifetime of impact."
    ];
    const random_index = Math.floor(Math.random() * loading_phrases.length);
    const random_phrase = loading_phrases[random_index];

    return (
        <div className="flex items-center justify-center h-[calc(100vh-208px)] overflow-hidden">
            <div className="text-center">
                <lord-icon
                    src="https://cdn.lordicon.com/ilhuppkd.json"
                    trigger="loop"
                    state="loop-cycle"
                    colors="primary:#101828,secondary:#00c951"
                    className="h-32 w-32 mb-4">
                </lord-icon>
                <h1 className="text-2xl font-bold mb-4">Loading...</h1>
                <p>{random_phrase}</p>
            </div>
        </div>
    );
}


