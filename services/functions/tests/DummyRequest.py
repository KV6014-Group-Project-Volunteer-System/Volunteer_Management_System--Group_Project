class DummyRequest():
    """A dummy request class based on https_fn.Request."""
    def __init__(self, method, payload) -> None:
        self.method: str = method
        self.payload: dict = payload        
        self.api_key: str = "QUl6YVN5QWQ5UDVTbGxtaXFyV0t3bnh3eDMxRjJaSnpyamZrZzhB"
        self.headers: dict = {
            "Content-Type": "application/json", 
            "Authorization": f"Bearer {self.api_key}"
        }
    
    def get_json(self):
        return self.payload
    
    def get(self, json_key):
        data = self.payload[json_key]
        return data