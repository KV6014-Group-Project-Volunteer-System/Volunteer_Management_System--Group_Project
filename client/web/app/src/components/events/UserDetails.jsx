export default function UserDetails({user}) {
    return (
        <div className="user-details">
            <p>{user.full_name}</p>
            <p>{user.events}</p>
        </div>
    )
}