import base64
from classes.ClientError import ClientError

class ApiKey:
    __api_key:str

    def __init__(self, api_key: str) -> None:
        self.__set_api_key(api_key)

    def __set_api_key(self, api_key: str) -> None:
        self.__api_key:str = api_key

    def validate_api_key(self, request_headers: dict[str, str]) -> bool:

        # Get the Authorisation Header
        if "Authorization" in request_headers:
            authorization_header = request_headers["Authorization"]
        elif "authorization" in request_headers:
            authorization_header = request_headers["authorization"]
        else:
            raise ClientError("Authorization Header is not found.", 401)
        
        # Check if the bearer token is present
        header = authorization_header[0:6]

        if header != "Bearer":
            raise ClientError(f"Invalid Authorization Header: {header}.", 400)
        
        # Extract and decode the API Key
        client_key = authorization_header[6:]

        print(client_key)

        try:
            decoded_client_key = base64.b64decode(client_key).decode("utf-8")
        except:
            raise ClientError(f"The authorization key used is in an invalid format ({client_key}).", 401)
        print(decoded_client_key)
        print(self.__api_key)
        
        # Verify API key
        if self.__api_key != decoded_client_key:
            raise ClientError(f"The authorization key used is invalid ({client_key}). Got: {decoded_client_key}; Expected: {self.__api_key}", 401)

        return True
