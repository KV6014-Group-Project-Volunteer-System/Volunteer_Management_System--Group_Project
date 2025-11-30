import { onAuthStateChanged } from "firebase/auth";
import { qryAddUser, qryEditUserDetails, qryUserDetails } from "@dataconnect/generated";

// A list of Global functions to used within the application

// Handle user authentication state changes and upsert user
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
 * Add the user to the database.
 * @param {string} userID 
 * @param {string} email 
 * @returns 
 */
export async function add_user(userID, email) {
    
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

// Get the details of the current user
export async function get_user_details() {
    try {
        const result = await qryUserDetails();
        return result;
    } catch (error) {
        throw Error(`Database Error: ${error}`);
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
