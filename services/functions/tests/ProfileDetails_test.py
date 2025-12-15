from unittest import TestCase, main
from tests.DummyRequest import DummyRequest
from classes.ProfileDetails import ProfileDetails 
from classes.ApiKey import ApiKey
from classes.ClientError import ClientError
import os
from dotenv import load_dotenv
from pathlib import Path

# Get the path to the folder one directory above this file
BASE_DIR: Path = Path(__file__).resolve().parent.parent  # two `.parent`s if needed
dotenv_path: Path = BASE_DIR / ".env"

# Load the .env file explicitly
load_dotenv(dotenv_path)
API_KEY: str = os.getenv("API_KEY", "invalid")

class ProfileDetailsTestCase(TestCase):  
    def test_successful_profile_details(self):
        payload = {
            "firstname": "John",
            "surname": "Doe",
            "date_of_birth": "1990-01-01",
            "postcode": "SW1A 1AA",
            "city_residence": "London",
            "phone_number": "07774 808256",
            "qualifications": "Basic First Aid",
            "weekly_hour_preferences": 20
        }

        req: DummyRequest = DummyRequest("POST", payload=payload)
        
        profile_details = ProfileDetails(req, ApiKey(API_KEY)) # type: ignore
        self.assertEqual(profile_details.get_status_code(), 200)
        

        

    def test_erroneous_profile_details(self):
        payload = {
            "firstname": ".//",
            "surname": ".//",
            "date_of_birth": "2004-07-17",
            "postcode": "24J 16G",
            "city_residence": "London",
            "phone_number": "nine-nine-nine",
            "qualifications": "Basic First Aid",
            "weekly_hour_preferences": 20
        }

        req: DummyRequest = DummyRequest("POST", payload=payload)

        try:
            profile_details = ProfileDetails(req, ApiKey(API_KEY)) # type: ignore
        except ClientError as ex:
            self.assertIn("firstname", ex.get_errors())
            self.assertIn("surname", ex.get_errors())
            self.assertIn("postcode", ex.get_errors())
            self.assertIn("phone_number", ex.get_errors())
            self.assertNotIn("date_of_birth", ex.get_errors())
            self.assertNotIn("city_residence", ex.get_errors())
            self.assertNotIn("qualifications", ex.get_errors())
            self.assertNotIn("weekly_hour_preferences", ex.get_errors())

    def test_extreme_profile_details(self):
        payload = {
            "firstname": "John",
            "surname": "Doe",
            "date_of_birth": "2004-07-17",
            "postcode": "SR9 0NQ",
            "city_residence": "London",
            "phone_number": "0191 6789",
            "qualifications": "Basic First Aid",
            "weekly_hour_preferences": 169
        }

        req: DummyRequest = DummyRequest("POST", payload=payload)

        try:
            profile_details = ProfileDetails(req, ApiKey(API_KEY)) # type: ignore
        except ClientError as ex:
            self.assertNotIn("firstname", ex.get_errors())
            self.assertNotIn("surname", ex.get_errors())
            self.assertNotIn("postcode", ex.get_errors())            
            self.assertNotIn("date_of_birth", ex.get_errors())
            self.assertNotIn("city_residence", ex.get_errors())
            self.assertNotIn("qualifications", ex.get_errors())
            self.assertIn("phone_number", ex.get_errors())
            self.assertIn("weekly_hour_preferences", ex.get_errors())        

if __name__ == "__main__":
    main(verbosity=2)