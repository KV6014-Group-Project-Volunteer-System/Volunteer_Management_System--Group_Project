const pr = new Intl.PluralRules("en-GB", { type: "ordinal" });

const suffixes = new Map([
    ["one", "st"],
    ["two", "nd"],
    ["few", "rd"],
    ["other", "th"],
]);
const formatOrdinals = (n) => {
    const rule = pr.select(n);
    const suffix = suffixes.get(rule);
    return `${n}${suffix}`;
};

export default function UserDetails({ user, current_user }) {
    const is_current_user = user?.userID == current_user?.userID;

    return (
        <div className="flex items-center gap-x-6">
            <img
                alt=""
                src={"https://api.dicebear.com/9.x/dylan/svg?radius=0&seed=" + encodeURIComponent(user.userID)}
                className="size-16 rounded-full outline-1 -outline-offset-1 outline-black/5"
            />
            <div>
                <h3 className="text-base/7 font-semibold tracking-tight text-gray-900">{user?.firstname && user?.surname ? `${user.firstname} ${user.surname}` : user.email.substring(0, user.email.indexOf("@"))}
                {is_current_user && (
                    <span className="ml-2 mb-1 inline-block rounded-full bg-green-600 px-3 py-1 text-xs font-bold tracking-wide text-white">
                        You
                    </span>
                )}
                </h3>
                <p className="text-sm/6 font-semibold text-green-600">{formatOrdinals(user.events_count+1)} Event</p>
            </div>
        </div>
    )
}