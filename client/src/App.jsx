import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Masters from "./pages/Masters";
import Transactions from "./pages/Transactions";
import Reports from "./pages/Reports";
import Alerts from "./pages/Alerts";
import CylinderHistory from "./pages/CylinderHistory";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/masters" element={<Masters />} />
        <Route path="/transactions/*" element={<Transactions />} />
        <Route path="/history" element={<CylinderHistory />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/alerts" element={<Alerts />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
