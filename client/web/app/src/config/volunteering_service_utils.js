import { onAuthStateChanged } from "firebase/auth";
import { qryAddUser } from "@dataconnect/generated";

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

// Add the user to the database
export async function add_user(userid, email) {
    try {
        const result = await qryAddUser({ userid, email });
        return result;
    } catch (error) {
        // throw new Error(`Database Error: ${error}`);
    }
}

// error response
// export const get_response_error = (error) => {
//     if (error === null || error === undefined) {
//         return null;
//     }

//     if (error.response) {
//         if (error.response.status === 400 && error.response.data) {
//             const response_errors = error.response.data.errors;
//             if (response_errors) {
//                 const error_data = {};
//                 for (const error_item of response_errors) {
//                     error_data[error_item.field] = error_item.default_message;
//                 }

//                 return error_data
//             }

//             return null
//         }
//     }
// }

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
