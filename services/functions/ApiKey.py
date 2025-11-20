import base64

class ApiKey:
    __api_key:str

    def __init__(self, api_key: str) -> None:
        self.__set_api_key(api_key)

    def __set_api_key(self, api_key: str) -> None:
        self.__api_key:str = api_key

    def validate_api_key(self, request_headers: dict[str, str]) -> bool:

        # Get the Authorisation Header
        if request_headers["Authorization"] != None:
            authorization_header = request_headers["Authorisation"]
        elif request_headers["authorization"] != None:
            authorization_header = request_headers["Authorisation"]
        else:
            # TODO: throw ClientError
            return False
        
        # Check if the bearer token is present
        header = authorization_header[0:6]

        if header != "Bearer":
            # TODO: throw ClientError
            return False
        
        # Extract and decode the API Key
        client_key = authorization_header[:6]
        decoded_client_key = base64.b64decode(client_key)

        # Verify API key
        if self.__api_key != decoded_client_key:
            # TODO: throw ClientError
            return False
        
        return True
