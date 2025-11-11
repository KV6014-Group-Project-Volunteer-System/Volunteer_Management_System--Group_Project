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
        const result = await qryAddUser({userid, email});
        return result;
    } catch (error) {
        // throw new Error(`Database Error: ${error}`);
    }
}
