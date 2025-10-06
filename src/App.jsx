

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AddVehiclePage from "./pages/AddVehiclePage";
import SearchBookPage from "./pages/SearchBookPage";
import BookingsPage from "./pages/BookingsPage";
import HomePage from "./pages/HomePage";
import AdminVehiclesPage from "./pages/admin/AdminVehiclesPage";

import Sidebar from "./components/Sidebar";

export default function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-gray-100">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 ml-64 p-6">
          <Routes>
             <Route path="/" element={<HomePage />} />
            <Route path="/add-vehicle" element={<AddVehiclePage />} />
            <Route path="/search-book" element={<SearchBookPage />} />
            <Route path="/bookings" element={<BookingsPage />} />
            <Route path="/admin/vehicles" element={<AdminVehiclesPage />} />
          
          </Routes>
        </main>
      </div>
    </Router>
  );
}
