export default function UserDetails({ user, current_user }) {
    const is_current_user = user?.userID == current_user?.userID;

    return (
        <div className={is_current_user ? "bg-green-100 text-green-800" : "text-gray-900"}>
            {is_current_user && (
                <span className="ml-2 rounded bg-gray-100 py-0.5 text-xs text-gray-700">
                    You
                </span>
            )}
            <p className="text-sm font-medium">Name: {user?.firstname && user?.surname ? `${user.firstname} ${user.surname}` : user.email.substring(0, user.email.indexOf("@"))} </p>
            <p className="text-xs text-gray-500">Events: {user.events_count}</p>
        </div>
    )
}