from classes.Endpoint import Endpoint, ClientError

class OrganisationRegistration(Endpoint):
    def _post(self) -> None:
        self._set_requires_key()

        try:
            request_data = self._request.get_json()
        except Exception as ex:
            raise ClientError("Invalid JSON", 400)

        errors: dict[str, str] = {}

        preferred_hours: int = (request_data.get("preferred_hours") or 0)
        preferred_days: list[str] = (request_data.get("preferred_days") or [])

        # Check for nulls (could be a set comparison)
        expected_keys: list[str] = ["preferred_hours", "preferred_days"]

        #TODO: Put this check into a function in the parent class
        for key in expected_keys:
            parameter = request_data.get(key)
            if parameter is None:
                errors[key] = f"{key} is required."
            elif parameter == "":
                errors[key] = f"{key} cannot be null."

        if preferred_hours and not isinstance(preferred_hours, int):
            errors["preferred_hours"] = "Your Availability must be an integer."
        elif preferred_hours == 0:
            errors["preferred_hours"] = "Your Availability must be more than 0 hours."

        if len(preferred_days) != 0:
            for day in preferred_days:
                if not isinstance(day, str):
                    errors["preferred_days"] = "Each of your prefered days must only contain letters."
                elif day == "":
                    errors["preferred_days"] = "Cannot contain nulls."
        else:
            errors["preferred_days"] = "At least one day must be picked."

        if errors:
            raise ClientError(code=400, errors=errors)
        else:
            self._set_status_code(200)
        return 
    
    def _options(self) -> None:
        self._set_status_code(204)
        self._set_headers("Access-Control-Allow-Methods", "POST, OPTIONS")