export default function AnalyticsDashboard() {
    return (
        <div>
            <div className="dashboard">
                <div className="KPIs">
                    <div className="Card">
                        <p className="KPI-header">Events Completed</p>
                        <p className="KPI-figure">10</p>
                    </div>
                    <div className="Card">
                        <p className="KPI-header">Hours Worked</p>
                        <p className="KPI-figure">42</p>
                    </div>
                    <div className="Card">
                        <p className="KPI-header">Avg Hours Worked per Event</p>
                        <p className="KPI-figure">4.2</p>
                    </div>
                    <div className="Card">
                        <p className="KPI-header">Organisations Supported</p>
                        <p className="KPI-figure">2</p>
                    </div>
                    <div className="filter">
                        <h2>Filter</h2>
                        <div className="filter-time">
                            <h3>Time</h3>
                            <p>Slider Here</p>
                        </div>
                        <div className="filter-organisation">
                            <h3>Organisation</h3>
                            <ul>
                                <li>
                                    <input type="checkbox" name="checkbox-St-John" id="checkbox-St-John" />
                                    <label htmlFor="checkbox-St-John">St John Ambulance</label>
                                </li>
                                <li>
                                    <input type="checkbox" name="checkbox-National-Trust" id="checkbox-National-Trust" />
                                    <label htmlFor="checkbox-National-Trust">National Trust</label>
                                </li>
                            </ul>


                        </div>
                    </div>
                </div>
            </div>
            <div className="upcoming-goals-certificates">
                <h1>Upcoming Goals and Certificates</h1>
                <ul>
                    <li>
                        <p>Yearly Retention Goal | St John Ambulance</p>
                        <p>28/100 Hours Worked this Year</p>
                    </li>
                    <li>
                        <p>Experienced Volunteer | Overall</p>
                        <p>42/500 Hours Worked Overall</p>
                    </li>
                </ul>
            </div>
            <div className="events-history">
                <h1>Tasks Completed</h1>
                <ul>
                    <li>
                        <p>Trees Planted</p>
                    </li>
                    <li>
                        <p>Tasks</p>
                    </li>
                    <li>
                        <p>Tasks...</p>
                    </li>
                </ul>
            </div>
        </div>
    )
}