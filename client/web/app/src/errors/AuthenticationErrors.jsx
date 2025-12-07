export class AuthenticationError extends Error {
    constructor(message = "", code = "") {
        super(message);
        this.name = "Authentication Error";
        this.code = code;
        this.set_reason_phrase();
    }

    set_reason_phrase() {
        // Different Phrases
        const code = this.code;

        switch(code) {
            case "auth/invalid-email":
                this.message = "You have entered an invalid email address.";
                break;
            case "auth/weak-password":
                this.message = "You have entered a password with too few characters. Passwords should be at least 6 characters long.";
                break;
            case "auth/invalid-credential":
            case "auth/wrong-password":
                this.message = "Invalid Credentials: The email and password you have entered do match those of an existing account.";
                break;
            case "auth/email-already-in-use":
                this.message = "The email entered has already been used. Try logging in with that email instead."
                break;
            case "auth/popup-closed-by-user":
                this.message = "The Single Sign-On popup was closed before completing authentication. Please try again."
                break;
            default:
                this.message = "Error not tracked: " + this.code;
                break;                
        }
    }
}