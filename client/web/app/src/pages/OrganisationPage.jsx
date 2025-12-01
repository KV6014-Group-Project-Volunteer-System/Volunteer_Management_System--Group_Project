export default function OrganisationPage() {
    return (
        <div className="organisation-profile">
            <h1 className="header1">Organisation Profile Name</h1>
            <div className="basic-details">
                <label htmlFor="about-us">About Us</label>
                <p className="description" id="about-us">
                    Some description about the organisation.
                </p>
                <button type="button">Apply</button>
            </div>

            <div className="events">
                <h2 className="header2">Upcoming Events</h2>
                <div className="upcoming-event-singular">
                    <p className="title-and-date">Title | Date</p>
                    <p className="location-and-time">Location | Time</p>
                    <p className="description">Description</p>
                    <button type="button">Register</button>
                </div>
                <div className="upcoming-events-list">
                    <ul>
                        <li className="list-row">
                            <p className="title-and-date">Title | Date</p>
                            <button type="button">View More Details</button>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}