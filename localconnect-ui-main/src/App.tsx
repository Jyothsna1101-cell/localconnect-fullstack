import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import ServiceListingPage from "./pages/ServiceListingPage";
import RequestPage from "./pages/RequestPage";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />

        {/* IMPORTANT FIX */}
        <Route path="/services" element={<ServiceListingPage />} />

        <Route path="/request" element={<RequestPage />} />

        {/* fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;