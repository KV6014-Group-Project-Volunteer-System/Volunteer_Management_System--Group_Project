import re
from datetime import datetime
from classes.Endpoint import Endpoint, ClientError

class ProfileDetails(Endpoint):
    def _post(self) -> None:
        
        try:
            request_data = self._request.get_json()
        except Exception as ex:
            raise ClientError("Invalid JSON", 400)

        errors: dict[str, str] = {}

        firstname: str = (request_data.get("firstname") or "").strip()
        surname: str = (request_data.get("surname") or "").strip()
        date_of_birth: str = (request_data.get("date_of_birth") or "").strip()
        postcode: str = (request_data.get("postcode") or "").strip()
        city_residence: str =  (request_data.get("city_residence") or "").strip()
        qualifications: str=  (request_data.get("qualifications") or "").strip()
        weekly_hour_preferences: int | str =  (request_data.get("weekly_hour_preferences") or "")

        # Check for nulls (could be a set comparison)
        expected_keys: list[str] = ["firstname", "surname", "date_of_birth", "postcode", "city_residence", "qualifications", "weekly_hour_preferences"]
        for key in expected_keys:
            parameter = request_data.get(key)
            if parameter is None:
                errors[key] = f"{key} is required"
            print(f"Key: {key}, Param: {parameter}")

        for param in request_data:
            if param not in expected_keys:
                print(f"Unexpected Key: {param}")

        # Check alphabetical
        if firstname and not firstname.isalpha():
            errors["firstname"] = "Firstname must contain letters only."

        if surname and not surname.isalpha():
            errors["surname"] = "Surname must contain letters only."
        
        if date_of_birth and not re.search("\d\d\d\d-\d\d-\d\d", date_of_birth):
            errors["date_of_birth"] = "Date of Birth format is invalid."
        elif date_of_birth and datetime.utcnow().strftime('%Y-%m-%d %H:%M:%S'):
            errors["date_of_birth"] = "Date of Birth cannot be in the future."
        # TODO: choose a different method as utcnow is deprecated


        if errors:
            raise ClientError(code=400, errors=errors)
        else:
            self._set_status_code(200)
        return 
    
    def _options(self) -> None:
        self._set_status_code(204)
        self._set_headers("Access-Control-Allow-Methods", "GET, OPTIONS")