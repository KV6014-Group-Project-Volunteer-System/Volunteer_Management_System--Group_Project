import os
from dotenv import load_dotenv

load_dotenv()

api_key: str | None = os.getenv("API_KEY")

