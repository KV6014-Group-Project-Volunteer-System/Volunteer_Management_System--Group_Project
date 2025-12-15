import { backend_URI } from "./firebase_config";

/**
 * A class representing the backend of our application.
 */
export class BackendRequest {
    /**
     * Constructor for the Database request.
     * 
     * @param {string} url_path A string representing the final part of the path to the resource. 
     * The scheme, host and most of the URI has already been provided.
     * @param {object} body_data A dictionary object representing the data to be sent to the
     * backend. Note: The data does not have to be converted to JSON - the function handles this for you.
     * 
     */
    constructor(url_path, body_data) {
        // Pre-defined Variables
        this.backend_key = "QUl6YVN5QWQ5UDVTbGxtaXFyV0t3bnh3eDMxRjJaSnpyamZrZzhB";
        this.backend_URI = backend_URI();
        this.headers = { 
            "Content-Type": "application/json", 
            "Authorization": `Bearer ${this.backend_key}`
        };

        // Request-specific Variables
        this.url_path = url_path;
        this.body_data = body_data;
    }

    /**
     * A function to handle the request to the backend service.
     * 
     * @returns {Promise} A response from the backend containing a status code and any data returned.
     * @throws {Error} If there is an error in the request. This may be invalid parameters or an error in transit.
     */
    async send() {
        try {
            console.log(`${this.backend_URI}/${this.url_path}`)
            const response = await fetch(`${this.backend_URI}/${this.url_path}`, {
                method: "POST",
                headers: this.headers,
                body: JSON.stringify(this.body_data)
            });

            const response_data = {
                data: await response.json(),
                status: response.status
            }

            return response_data;
        } catch (error) {
            throw Error (`Network Error: The call to the backend failed to fetch. 
                If this is the deployed environment, this is because the backend has not been deployed.`)
        };   

    }



} 