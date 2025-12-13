export default function RetrospectiveLogTask() {
    return (
        <div>
            <form>
                <p>Please fill out the following form to perform a retrospective log
                    task. First, select an organisation and then a subsequent task from
                    the drop down lists below. Then, enter how many hours you worked
                    for that event.
                </p>

                <label htmlFor="organisation-select">Organisation: </label>
                <select required name="organisation" id="organisation-select">
                    <option value="">--Please choose an Organisation--</option>
                </select>

                <label htmlFor="event-select">Event: </label>
                <select required name="event" id="event-select">
                    <option value="">--Please choose an Event--</option>
                </select>

                <label htmlFor="hours-worked">Hours Worked: </label>
                <input
                    id="hours-worked"
                    type="number"
                    min="1"
                    max="168"
                    required
                />
                <button>Submit Log</button>
            </form>
            <div>
                <h2>Past Self-logged Tasks</h2>
                <ul>
                    <li>
                        <p>Riverside Fayre - First Aid</p>
                        <button>Edit</button>
                        <button>Delete</button>
                    </li>
                    <li>
                        <p>Tree Planting</p>
                        <button>Edit</button>
                        <button>Delete</button>
                    </li>
                    <li>
                        <p>Business Park - First Aid</p>
                        <button>Edit</button>
                        <button>Delete</button>
                    </li>
                </ul>
            </div>
        </div>
    )
}