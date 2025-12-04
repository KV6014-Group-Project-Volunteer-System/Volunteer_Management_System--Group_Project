import AuthenticationPage from "./pages/AuthenticationPage";
import AccountDetails from "./pages/AccountDetails";
import NotFound from "./pages/NotFound";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import SetupAccount from "./pages/SetupAccount";
import OrganisationSearch from "./pages/OrganisationSearch";
import OrganisationPage from "./pages/OrganisationPage";
import OrganisationRegister from "./pages/OrganisationRegister";

export default function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<AuthenticationPage />} />
                <Route path="/myaccount" element={<AccountDetails />} />
                <Route path="/setup-account" element={<SetupAccount />} />
                <Route path="/search/organisation" element={<OrganisationSearch />} />
                <Route path="/search/organisation/:organisation_id" element={<OrganisationPage />} />
                <Route path="/search/organisation/:organisation_id/register-form" element={<OrganisationRegister />} />
                <Route path="/event:event_id" element={<OrganisationPage />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Router>
    );
}
