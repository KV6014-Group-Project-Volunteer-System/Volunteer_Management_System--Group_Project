import AuthenticationPage from "./pages/AuthenticationPage";
import { NotFound } from "./pages/NotFound";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

export default function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<AuthenticationPage />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Router>
    );
}
