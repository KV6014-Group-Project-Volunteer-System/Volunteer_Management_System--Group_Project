export default function UserDetails({user}) {
    console.log(user)
    return (
        <div className="user-details">
            <p>Name: {user?.firstname && user?.surname ? `${user.firstname} ${user.surname}` : user.email.substring(0, user.email.indexOf("@"))} </p>
            <p>Events: {user.events_count}</p>
        </div>
    )
}