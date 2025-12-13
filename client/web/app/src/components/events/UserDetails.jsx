export default function UserDetails({ user, current_user }) {
    const is_current_user = user?.userID == current_user?.userID;

    return (
        <div className={is_current_user ? "bg-green-100 text-green-800" : "text-gray-900"}>
            {is_current_user && (
                <span className="mb-1 inline-block rounded-full bg-green-600 px-3 py-1 text-xs font-bold tracking-wide text-white">
                    You
                </span>
            )}
            <p className="text-sm font-medium">Name: {user?.firstname && user?.surname ? `${user.firstname} ${user.surname}` : user.email.substring(0, user.email.indexOf("@"))} </p>
            <p className="text-xs text-gray-500">Events: {user.events_count}</p>
        </div>
    )
}