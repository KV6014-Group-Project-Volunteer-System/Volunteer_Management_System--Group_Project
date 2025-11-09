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

// Fetch current user profile
// export const handleGetCurrentUser = async () => {
//     try {
//         const response = await getCurrentUser();
//         return response.data.user;
//     } catch (error) {
//         console.error("Error fetching user profile:", error);
//         return null;
//     };
// }

// Create the user in the database
export function add_user(user_id, email) {
    try {
        const result = qryAddUser([user_id, email]);
        return result;
    } catch (error) {
        console.error;
    }
}