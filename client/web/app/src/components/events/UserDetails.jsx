export default function UserDetails({user}) {
    return (
        <div className="user-details">
            <p>Name: {user.full_name}</p>
            <p>Events: {user.events}</p>
        </div>
    )
}