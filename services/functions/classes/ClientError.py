class ClientError(Exception):

    def __init__(self, message: str ="", code: int =0, errors: dict[str, str] = {}) -> None:
        super().__init__(message)
        self.message: str = message
        self.code: int = code
        self.errors: dict[str, str] = errors
        self.__set_reason_phrase()

    def get_status_code(self) -> int:
        return self.code
    
    def get_message(self) -> str:
        return self.message
    
    def get_errors(self) -> dict[str, str]:
        return self.errors

    def __set_reason_phrase(self):
        code: int = self.code

        msg_to_append =""

        # Save the original message to a new variable if one is set.
        if len(self.message) > 0:
            msg_to_append: str = f": {self.message}"
        
        match code:
            case 400:
                self.message = "Bad Request"      
            case 401: 
                self.message  = "Unauthorised"       
            case 404:
                self.message  = "Resource Not found"       
            case 405:
                self.message  = "Method not allowed"           
            case 409:
                self.message  = "Conflict"   
            case 422:
                self.message  = "Invalid Parameter"
          
            case _:
            # If no status code is provided.
                self.message  = "Unknown Error"
                self.code = 500
    
        # Append the original message to the standardised message to provide further context of an error.
        if msg_to_append:
            self.message += msg_to_append

            
