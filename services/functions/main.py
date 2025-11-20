# Welcome to Cloud Functions for Firebase for Python!
# To get started, simply uncomment the below code or create your own.
# Deploy with `firebase deploy`

from firebase_functions import https_fn
from firebase_functions.options import set_global_options
from firebase_admin import initialize_app
import json
from classes.Endpoint import Endpoint
from classes.ApiKey import ApiKey
from classes.ClientError import ClientError
from classes.ProfileDetails import ProfileDetails


# For cost control, you can set the maximum number of containers that can be
# running at the same time. This helps mitigate the impact of unexpected
# traffic spikes by instead downgrading performance. This limit is a per-function
# limit. You can override the limit for each function using the max_instances
# parameter in the decorator, e.g. @https_fn.on_request(max_instances=5).
set_global_options(max_instances=10)

initialize_app()

def cors_response(body, status=200):
    return https_fn.Response(
        body,
        status=status,
        headers={
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "*",
            "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
        }
    )

def get_default_headers() -> dict[str, str]:
    return {
            "Content-Type": "application/json",
            "Content-langauge": "en",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "*",
    }

@https_fn.on_request()
def api_login(req: https_fn.Request) -> https_fn.Response:
    
    return https_fn.Response("Hello world!")

@https_fn.on_request()
def api_test(req: https_fn.Request) -> https_fn.Response:
    # Make new request class <- already done by the library
    # Make new endpoint class
    # Make new response class <- already done by the library
    # alter response to include CORS by default, and to add http headers to set the available pre-flight options

    # get data, status code and headers from the endpoint

    # set the status code and headers in the response
    # set the json data in the reponse
    return https_fn.Response("Hello world!")

@https_fn.on_request()
def api_test2(req: https_fn.Request) -> https_fn.Response:
    # Make new endpoint class
    try:
        test_class = Endpoint(req, ApiKey("hello there"))
        data = test_class.get_data()
        status_code: int = test_class.get_status_code()
        headers: dict[str, str] = test_class.get_http_headers()
    except ClientError as ex:
        error_message: str = ex.get_message()
        errors: dict[str, str] = ex.get_errors()
        data = {"error_message": error_message}

        # Only append error data if there is any
        if len(errors) > 0:
            data["error"] = errors # type: ignore

        status_code = ex.get_status_code()
        headers={}

    # Append default headers
    headers.update(get_default_headers())

    # TODO: Have validation errors be stacked into an array before returning a client error
    return https_fn.Response(json.dumps(data), status=status_code, headers=headers)


@https_fn.on_request()
def api_profile_details_test(req: https_fn.Request) -> https_fn.Response:
    # Make new endpoint class
    try:
        profile_details = ProfileDetails(req, ApiKey("hello there"))
        data = profile_details.get_data()
        status_code: int = profile_details.get_status_code()
        headers: dict[str, str] = profile_details.get_http_headers()
    except ClientError as ex:
        error_message: str = ex.get_message()
        errors: dict[str, str] = ex.get_errors()
        data = {"error_message": error_message}

        # Only append error data if there is any
        if len(errors) > 0:
            data["error"] = errors # type: ignore

        status_code = ex.get_status_code()
        headers={}

    # Append default headers
    headers.update(get_default_headers())

    # TODO: Have validation errors be stacked into an array before returning a client error
    return https_fn.Response(json.dumps(data), status=status_code, headers=headers)

@https_fn.on_request()
def api_profile_details(req: https_fn.Request) -> https_fn.Response:
    # Always handle OPTIONS (preflight)
    if req.method == "OPTIONS":
        return cors_response("", status=204)

    # ❗ Even for invalid methods, return CORS headers
    if req.method != "POST":
        return cors_response(
            json.dumps({"error": f"Method {req.method} not allowed", "test": "i just want to see if the message is added to the screen"}),
            status=405
        )
    
    try:
        data = req.get_json()  # Parse JSON body
    except:
        return https_fn.Response("Invalid JSON", status=400)
    
    errors: dict = {}

    # -----------------------
    # 1. Firstname
    # -----------------------
    firstname = (data.get("firstname") or "").strip()
    if not firstname:
        errors["firstname"] = "Firstname is required."
    elif not firstname.isalpha():
        errors["firstname"] = "Firstname must contain letters only."

    # -----------------------
    # 2. Surname
    # -----------------------
    surname = (data.get("surname") or "").strip()
    if not surname:
        errors["surname"] = "Surname is required."
    elif not surname.isalpha():
        errors["surname"] = "Surname must contain letters only."

    unknown = (data.get("unknown") or "").strip()
    if not unknown:
        errors["unknown"] = "This is a test"
    # Firstname
    # Surname
    # Date of Birth
    # Home Address Postcode <- which is already handled
    # Qualifications
    # Weekly Hour availablity
        # -----------------------
    # Return results
    # -----------------------
    if errors:
        return cors_response(json.dumps({"error": errors}), status=400)

    # Return empty JSON
    return cors_response(json.dumps({}), status=201)