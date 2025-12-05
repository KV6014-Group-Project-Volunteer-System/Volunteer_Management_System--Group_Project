import { AuthenticationError } from "./AuthenticationErrors";

export class DatabaseError extends AuthenticationError {
    constructor(message = "", code = "") {
        super(message, code);
        this.name = "Database Error";
    }

    set_reason_phrase() {
        switch (this.code) {
            case "auth/network-request-failed":
                this.message = "Connection with the Database has failed. Either the DataConnect emulator is not currently running or the resource does not exist."
                break;
            case "other":
                this.message = "Connection with the Database has failed. Either the DataConnect emulator is not currently running or the resource does not exist.";
                break;
        }
    }
}