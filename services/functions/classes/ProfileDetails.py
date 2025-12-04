import re
import phonenumbers
from phonenumbers import NumberParseException, carrier
from datetime import datetime
from classes.Endpoint import Endpoint, ClientError

class ProfileDetails(Endpoint):
    def _post(self) -> None:
        
        try:
            request_data = self._request.get_json()
        except Exception as ex:
            raise ClientError("Invalid JSON", 400)

        errors: dict[str, str] = {}

        firstname: str = (request_data.get("firstname") or "")
        surname: str = (request_data.get("surname") or "")
        date_of_birth: str = (request_data.get("date_of_birth") or "")
        postcode: str = (request_data.get("postcode") or "")
        city_residence: str =  (request_data.get("city_residence") or "")
        phone_number: str =  (request_data.get("phone_number") or "")
        qualifications: str=  (request_data.get("qualifications") or "")
        weekly_hour_preferences: int | str =  (request_data.get("weekly_hour_preferences") or "")

        # Check for nulls (could be a set comparison)
        expected_keys: list[str] = ["firstname", "surname", "date_of_birth", "postcode", "city_residence", "phone_number", "qualifications", "weekly_hour_preferences"]
        for key in expected_keys:
            parameter = request_data.get(key)
            if parameter is None:
                errors[key] = f"{key} is required."
            elif parameter == "":
                errors[key] = f"{key} cannot be null."
            print(f"Key: {key}, Param: {parameter}")

        for param in request_data:
            if param not in expected_keys:
                print(f"Unexpected Key: {param}, (Value: {request_data[param]})")

        # Check alphabetical
        if firstname and (not isinstance(firstname, str) or not firstname.isalpha()):
            errors["firstname"] = "Firstname must contain letters only."

        if surname and (not isinstance(surname, str) or not surname.isalpha()):
            errors["surname"] = "Surname must contain letters only."
        
        date_of_birth_format: str = r"^\d\d\d\d-\d\d-\d\d$"
        if date_of_birth and not re.match(date_of_birth_format, date_of_birth): # type: ignore -- because there is nothing wrong
            errors["date_of_birth"] = "Date of Birth format is invalid."
        elif date_of_birth and datetime.strptime(date_of_birth, "%Y-%m-%d") > datetime.utcnow():
            errors["date_of_birth"] = "Date of Birth cannot be in the future."
        # TODO: choose a different method as utcnow is deprecated

        uk_postcode_format: str = r"^[A-Za-z][A-Za-z]\d\d?\s?\d[A-Za-z][A-Za-z]$"
        if postcode and not re.match(uk_postcode_format, postcode): # type: ignore
            errors["postcode"] = "Postcode format is invalid."
        
        if phone_number:
            try:
                uk_phone_number: phonenumbers.PhoneNumber = phonenumbers.parse(phone_number, "GB")
                print(uk_phone_number)
            except NumberParseException as ex:
                errors["phone_number"] = "Phone number format is invalid for the UK."
            else:    
                if not phonenumbers.is_valid_number(uk_phone_number):
                    errors["phone_number"] = "Phone number format is invalid."
                print(carrier.name_for_number(uk_phone_number, "en"))

        if qualifications and not isinstance(qualifications, str):
            errors["qualifications"] = "Qualifications must contain letters only."

        if weekly_hour_preferences and not isinstance(weekly_hour_preferences, int):
            errors["weekly_hour_preferences"] = "Weekly Hour Preference must be an integer"
            print(type(weekly_hour_preferences))
            
        if errors:
            raise ClientError(code=400, errors=errors)
        else:
            self._set_status_code(200)
        return 
    
    def _options(self) -> None:
        self._set_status_code(204)
        self._set_headers("Access-Control-Allow-Methods", "POST, OPTIONS")