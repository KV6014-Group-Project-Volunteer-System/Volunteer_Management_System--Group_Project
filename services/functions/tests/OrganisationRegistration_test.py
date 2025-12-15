from unittest import TestCase, main
from classes.OrganisationRegistration import OrganisationRegistration 
from classes.ApiKey import ApiKey
from classes.ClientError import ClientError
from tests.DummyRequest import DummyRequest

import os
from dotenv import load_dotenv
from pathlib import Path

# Get the path to the folder one directory above this file
BASE_DIR: Path = Path(__file__).resolve().parent.parent  # two `.parent`s if needed
dotenv_path: Path = BASE_DIR / ".env"

# Load the .env file explicitly
load_dotenv(dotenv_path)
API_KEY: str = os.getenv("API_KEY", "invalid")

class OrganisationRegistrationTestCase(TestCase):  
    def test_successful_organisation_registration(self):
        payload = {
            "preferred_hours": 24,
            "preferred_days": "Monday, Tuesday",
            "specified_account_hours": 20,
            "total_account_hours": 0
        }

        req: DummyRequest = DummyRequest("POST", payload=payload)
        
        organisation_registration: OrganisationRegistration = OrganisationRegistration(req, ApiKey(API_KEY)) # type: ignore
        self.assertEqual(organisation_registration.get_status_code(), 200)     

    def test_erroneous_organisation_registration(self):
        payload = {
            "preferred_hours": "twenty-four",
            "preferred_days": "Monday, Tuesday",
            "specified_account_hours": 48,
            "total_account_hours": 0
        }

        req: DummyRequest = DummyRequest("POST", payload=payload)       
        
        try:
            organisation_registration: OrganisationRegistration = OrganisationRegistration(req, ApiKey(API_KEY)) # type: ignore
        except ClientError as ex:
            self.assertIn("preferred_hours", ex.get_errors())

    def test_extreme_organisation_registration(self):
        payload = {
            "preferred_hours": 28,
            "preferred_days": "Monday, Tuesday",
            "specified_account_hours": 20,
            "total_account_hours": 0
        }

        req: DummyRequest = DummyRequest("POST", payload=payload)       
        
        try:
            organisation_registration: OrganisationRegistration = OrganisationRegistration(req, ApiKey(API_KEY)) # type: ignore
        except ClientError as ex:
            self.assertIn("preferred_hours", ex.get_errors())
        

if __name__ == "__main__":
    main(verbosity=2)