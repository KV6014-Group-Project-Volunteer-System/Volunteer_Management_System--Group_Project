from classes.Endpoint import Endpoint, ClientError

class ProfileDetails(Endpoint):
    def _post(self) -> None:
        
        try:
            request_data = self._request.get_json()
        except Exception as ex:
            raise ClientError("Invalid JSON", 400)

        errors: dict[str, str] = {}
        firstname = (request_data.get("firstname") or "").strip()
        if not firstname:
            errors["firstname"] = "Firstname is required."
        elif not firstname.isalpha():
            errors["firstname"] = "Firstname must contain letters only."

        surname = (request_data.get("surname") or "").strip()
        if not surname:
            errors["surname"] = "Surname is required."
            # TODO: Create a generalised loop for checking the presence of each parameter
        elif not surname.isalpha():
            errors["surname"] = "Surname must contain letters only."

        date_of_birth = (request_data.get("date_of_birth") or "").strip()
        if not date_of_birth:
            errors["date_of_birth"] = "Date of Birth is required"
            
        print(date_of_birth) 
        
        postcode = (request_data.get("postcode") or "").strip()
        if not postcode:
            errors["postcode"] = "Postcode is required"


        if errors:
            raise ClientError(code=400, errors=errors)
        else:
            self._set_status_code(200)
        return 
    
    def _options(self) -> None:
        self._set_status_code(204)
        self._set_headers("Access-Control-Allow-Methods", "GET, OPTIONS")