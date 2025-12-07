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
from classes.OrganisationRegistration import OrganisationRegistration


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

def get_default_headers(req) -> dict[str, str]:
    allowed_domains: set = {
        "https://volunteer-management-sys-36160.web.app",
        "http://localhost:5173"
    }

    origin = req.headers.get("origin", "")
    print(origin)
    print(origin in allowed_domains)
    if origin in allowed_domains:
        allowed_origin = origin
    else:
        allowed_origin = "null"

    return {
            "Content-Type": "application/json",
            "Content-langauge": "en",
            "Access-Control-Allow-Origin": allowed_origin,
            "Access-Control-Allow-Headers": "*",
    }


@https_fn.on_request()
def api_profile_details(req: https_fn.Request) -> https_fn.Response:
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
    headers.update(get_default_headers(req))

    return https_fn.Response(json.dumps(data), status=status_code, headers=headers)

@https_fn.on_request()
def api_organisation_registeration_form(req: https_fn.Request) -> https_fn.Response:
    # Make new endpoint class
    try:
        profile_details = OrganisationRegistration(req, ApiKey("hello there"))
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
    headers.update(get_default_headers(req))

    return https_fn.Response(json.dumps(data), status=status_code, headers=headers)