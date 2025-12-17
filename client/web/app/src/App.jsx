import AuthenticationPage from "./pages/AuthenticationPage";
import AccountDetails from "./pages/AccountDetails";
import NotFound from "./pages/NotFound";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import SetupAccount from "./pages/SetupAccount";
import OrganisationSearch from "./pages/OrganisationSearch";
import OrganisationPage from "./pages/OrganisationPage";
import OrganisationRegister from "./pages/OrganisationRegister";
import Menu from "./pages/Menu";
import RootLayout from "./layout/RootLayout";
import Featured from "./pages/Featured";
import { NavigationProvider } from "./contexts/NavigationContext";
import Event from "./pages/Event";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";
import RetrospectiveLogTask from "./pages/RetrospectiveLogTask";
import Notifications from "./pages/Notifications";
import NotificationPreferences from "./pages/NotificationPreferences";
import Comments from "./pages/Comments";
import Calendar from "./pages/Calendar";
import CreatePost from "./pages/CreatePost";
import Feed from "./pages/Feed";
import Messages from "./pages/Messages";
import Chat from "./pages/Chat";
import Accessibility from "./pages/Accessibility";

export default function App() {
    return (
        <NavigationProvider>
            <Router>
                <Routes>

                    {/* No layout for authentication or the NotFound page */}
                    <Route path="/" element={<AuthenticationPage />} />
                    <Route path="*" element={<NotFound />} />

                    {/* All other pages use RootLayout */}
                    <Route element={<RootLayout />}>
                        <Route path="/account" element={<AccountDetails />} />
                        <Route path="/account/accessibility" element={<Accessibility />} />
                        <Route path="/setup-account" element={<SetupAccount />} />
                        <Route path="/account/notifications/preferences" element={<NotificationPreferences />} />
                        <Route path="/account/analytics-dashboard" element={<AnalyticsDashboard />} />
                        <Route path="/search/organisation" element={<OrganisationSearch />} />
                        <Route path="/search/organisation/:organisation_id" element={<OrganisationPage />} />
                        <Route path="/search/organisation/:organisation_id/register-form" element={<OrganisationRegister />} />
                        <Route path="/event/:event_id" element={<Event />} />
                        <Route path="/menu" element={<Menu />} />
                        <Route path="/featured" element={<Featured />} />  
                        <Route path="/retrospective-log-tasks" element={<RetrospectiveLogTask />} />              
                        <Route path="/notifications" element={<Notifications />} />
                        <Route path="/account/notifications/preferences" element={<NotificationPreferences />} />
                        <Route path="/comments" element={<Comments />} />
                        <Route path="/calendar" element={<Calendar />} />
                        <Route path="/createpost" element={<CreatePost />} />
                        <Route path="/feed" element={<Feed />} />
                        <Route path="/messages" element={<Messages />} />
                        <Route path="/chat" element={<Chat />} />
                    </Route>

                </Routes>
            </Router>
        </NavigationProvider>
    );
}