import FormFieldError from "./FormFieldError";

/**
 * Renders the input error attribute onto the screen.
 * 
 * @param {Object} error The complete error object returned from validation.
 * @param {*} error_attribute The key within the error object that you would like to render (e.g. "email", "password").
 * @returns {JSX.Element|null} A <FormFieldError> element if the error exists, otherwise null.
 */
export default function RenderError(error, error_attribute) {
    if (!error?.[error_attribute]) return null;

    return (
        <FormFieldError message={error[error_attribute]} />
    );
}