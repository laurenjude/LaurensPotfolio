import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* The old projects page now lives in the Work section of the home page. */}
        <Route path="/portfolio" element={<Navigate to="/#work" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
