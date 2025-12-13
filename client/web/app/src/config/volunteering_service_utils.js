import { onAuthStateChanged } from "firebase/auth";
import { qryAddUser, qryEditUserDetails, qryUserDetails, qryOrganisations, qryOrganisationDetails, qryOrganisationEventsFuture, qryOrganisationEventsPast, mtrAddUserOrganisation, qryUserOrganisationDetails, qryUserOrganisationEvents, qryEventDetails, qryUsersOnEvent, qryUserEventsCount, mtrAddUserToEvent, mtrDeleteEventUser, qryUserOrganisationAndEvents } from "@dataconnect/generated";
import { DatabaseError } from "../errors/DatabaseError";

// A list of Global functions to used within the application


/**
 * Converts a timestamp to just a 24 hour format.
 * 
 * @param {string} timestamp A string representing an ISO-8601 date/time.
 * @returns {string} The time in a hh:mm format.
 */
export function format_time(timestamp) {
    const d = new Date(timestamp);
    return d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: true })
}

/**
 * Converts a timestamp to just a Day, Month, Year format
 * 
 * @param {string} timestamp A string representing an ISO-8601 date/time.
 * @return {string} The Day, Month and Year in a dd/mm/yyyy format.
 */
export function format_date(timestamp) {
    const d = new Date(timestamp);
    return d.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" })
}

/**
 * Converts a timestamp to a Day, suffix and Month format.
 * 
 * @param {string} timestamp A string representing an ISO-8601 date/time.
 * @return {string} The Day followed by a suffix (such as "st", "nd", "rd", "th") and shortform Month. 
 */
export function format_date_short(timestamp) {
    const d = new Date(timestamp);
    const day = d.getDate();
    const month = d.toLocaleDateString("en-GB", { month: "short" });

    // Add a suffix to the date
    let suffix = "th"

    if (day < 10 || day > 13) {
        switch (d.getDate % 10) {
            case 1:
                suffix = "st";
                break;
            case 2:
                suffix = "nd";
                break;
            case 3:
                suffix = "rd";
                break;
        }
    }

    return `${day}${suffix} ${month}`;
}

// Handle user authentication state changes
export const handle_auth_state_change = (auth, set_user) => {
    return onAuthStateChanged(auth, async (user) => {
        if (user) {
            set_user(user);
        } else {
            set_user(null);
        }
    });
};

/**
 * Add a user to the database.
 * 
 * @param {string} userID 
 * @param {string} email 
 * @returns 
 */
export async function add_user(userID, email) {
    // TODO: remove the userID parameter and change the database query to just use the auth.id instead
    try {
        const result = await qryAddUser({ userID, email });
        return result;
    } catch (error) {
        throw Error(`Database Error: ${error}`);
    }
}

// Edit the details of the user
export async function edit_user_details({ firstname, surname, dateOfBirth, postcode, cityResidence, phoneNumber, qualifications, weeklyHourPreference }) {
    try {
        const result = await qryEditUserDetails({ firstname, surname, dateOfBirth, postcode, cityResidence, phoneNumber, qualifications, weeklyHourPreference });
        return result;
    } catch (error) {
        throw Error(`Database Error: ${error}`);
    }
}


/**
 * Get the details of the current user.
 * 
 * @returns {Promise} An object (dictionary) containing all the information of the user --
 * including their userID, email, firstname, surname, date of birth, postcode, city residence,
 * phone number, qualifications, weekly hour preferences and the date the account was created. 
 * 
 * @throws {Error} If there is an error in transit with the Data Connect service.
 */
export async function get_user_details() {
    try {
        const result = await qryUserDetails();
        return result;
    } catch (error) {
        throw new DatabaseError("", error.code);
    }
}

/**
 * 
 * @returns {Promise} An array of organisations, where each which element is an object.
 */
export async function get_organisations() {
    try {
        const result = await qryOrganisations();
        return result;
    } catch (error) {
        throw new DatabaseError("", error.code);
    }
}

export async function get_organisation_details(organisationID) {
    try {
        const result = await qryOrganisationDetails({ organisationID });
        return result;
    } catch (error) {
        console.log(error)
        throw new DatabaseError("", error.code);
    }
}

export async function get_organisation_events_future(organisationID) {
    try {
        const result = await qryOrganisationEventsFuture({ organisationID });
        return result;
    } catch (error) {
        console.log(error)
        throw new DatabaseError("", error.code);
    }
}

export async function get_organisation_events_past(organisationID) {
    try {
        const result = await qryOrganisationEventsPast({ organisationID });
        return result;
    } catch (error) {
        console.log(error)
        throw new DatabaseError("", error.code);
    }
}

/**
 * Add the current user to the input organisation
 * @param {UUID} organisationID The UUIDv4 of a specified organisation. 
 */
export async function add_user_to_organisation(organisationID, preferredWeeklyHours, preferredWeeklyDays) {
    try {
        const result = await mtrAddUserOrganisation(organisationID, preferredWeeklyHours, preferredWeeklyDays);
        return result;
    } catch (error) {
        console.log(error)
        throw new DatabaseError("", error.code);
    }
}

/**
 * Checks to see if the user is enrolled onto the input organisation
 * @param {UUID} organisationID The UUIDv4 of a specified organisation.
 * @returns {Promise} The details of the user and organisation.
 */
export async function get_user_organisation_membership(organisationID) {
    try {
        const result = await qryUserOrganisationDetails({ organisationID })
        return result;

    } catch (error) {
        console.log(error)
        throw new DatabaseError("", error.code);
    }
}

export async function get_user_events() {
    try {
        const result = await qryUserOrganisationEvents()
        return result;
    } catch (error) {
        console.log(error)
        throw new DatabaseError("", error.code);
    }
}

export async function get_user_organisation_events() {
    try {
        const result = await qryUserOrganisationAndEvents()
        return result;
    } catch (error) {
        console.log(error)
        throw new DatabaseError("", error.code);
    }
}

/**
 * Checks to see if the user is enrolled onto the input organisation
 * @param {UUID} organisationID The UUIDv4 of a specified organisation.
 * @returns {Boolean} Returns true if the user is in the organisation - false otherwise.
 */
export async function check_user_organisation_membership(organisation_id) {
    const membership = await get_user_organisation_membership(organisation_id);

    if (membership.data.UserOrganisation !== null) {
        return true;
    }

    return false;
}

export async function get_event_details(eventID) {
    try {
        const result = await qryEventDetails({ eventID });
        return result;
    } catch (error) {
        console.log(error)
        throw new DatabaseError("", error.code);
    }
}

export async function get_users_on_event(eventID) {
    try {
        const result = await qryUsersOnEvent({ eventID });
        return result;
    } catch (error) {
        console.log(error)
        throw new DatabaseError("", error.code);
    }
}

/**
 * Returns the number of events a user has completed
 * @param {String} $userID The unique identifier for a user.
 * @returns 
 */
export async function get_user_events_count(userID) {
    try {
        const result = await qryUserEventsCount({ userID });
        return result;
    } catch (error) {
        console.log(error)
        throw new DatabaseError("", error.code);
    }
}

/**
 * Add the current user to the specified event.
 * @param {UUID} eventID The unique identifier for an event.
 */
export async function add_user_event(eventID, volunteerType, hoursWorked) {
    try {
        const result = await mtrAddUserToEvent({ eventID, volunteerType, hoursWorked });
        return result;
    } catch (error) {
        console.log(error)
        throw new DatabaseError("", error.code);
    }
}

export async function delete_user_event(eventID) {
    try {
        const result = await mtrDeleteEventUser({ eventID });
        return result;
    } catch (error) {
        console.log(error)
        throw new DatabaseError("", error.code);
    }
}

export const get_response_error = (data) => {
    if (data === null || data === undefined) {
        return null;
    }
    // console.log("Original Data:", error)
    // const error_data = {};
    // for (const [key, value] of error) {
    //     error_data[key] = value;
    // }

    if (data.error) {
        const error_data = {};

        console.log(data.error)
    }

    return data.error;
}
