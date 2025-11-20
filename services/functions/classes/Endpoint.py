from classes.ApiKey import ApiKey
from classes.ClientError import ClientError
from firebase_functions import https_fn

class Endpoint():
    def __init__(self, request: https_fn.Request, api_key: ApiKey) -> None:
        self.__status_code: int = 400
        self.__headers: dict[str, str] = {}
        self.__data = None
        self._request: https_fn.Request = request
        self.__api_key: ApiKey = api_key

        self.__set_default_headers()

        match self._request.method:
            case "GET":
                self._get()
            case "POST":
                self._post()
            case "PATCH":
                self._patch()
            case "PUT":
                self._put()
            case "DELETE":
                self._delete()
            case "OPTIONS":
                self._options()
            case _:
                raise ClientError(code=405)
    
    def _set_status_code(self, status_code: int) -> None:
        self.__status_code = status_code

    def _set_headers(self, header_name: str, header_value: str) -> None:
        self.__headers[header_name] = header_value

    def __set_default_headers(self) -> None:
        self._set_headers("Content-Type",  "application/json")
        self._set_headers("Content-language",  "eng")

        self._set_headers("Access-Control-Allow-Origin",  "*")

    def _set_data(self, data) -> None:
        self.__data = data

    def _set_requires_key(self) -> None:
        self.__api_key.validate_api_key(dict(self._request.headers))

    def get_data(self):
        return self.__data
    
    def get_status_code(self) -> int:
        return self.__status_code
    
    def get_http_headers(self) -> dict[str, str]:
        return self.__headers
    

    # <----------------- HTTP Methods ----------------->

    def _get(self) -> None:
        raise ClientError(message="GET",code=405)

    def _post(self) -> None:
        raise ClientError(message="POST",code=405)
    
    def _patch(self) -> None:
        raise ClientError(message="PATCH",code=405)

    def _put(self) -> None:
        raise ClientError(message="PUT",code=405)

    def _delete(self) -> None:
        raise ClientError(message="DELETE",code=405)

    def _options(self) -> None:
        raise ClientError(message="OPTIONS",code=405)
    