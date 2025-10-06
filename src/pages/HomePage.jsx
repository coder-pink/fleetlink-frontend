import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br text-center px-4">
      <div className="max-w-3xl">
        {/* Hero Section */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-blue-700 mb-4">
          Welcome to FleetLink 
        </h1>
        <p className="text-gray-700 text-lg md:text-xl mb-8">
          Simplify your vehicle bookings and fleet management.  
          Add vehicles, search available rides, and manage all your bookings — in one place.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/search-book"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Search & Book Vehicle
          </Link>
          <Link
            to="/add-vehicle"
            className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            Add Vehicle
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 text-gray-500 text-sm">
        © {new Date().getFullYear()} FleetLink. All rights reserved.
      </footer>
    </div>
  );
}
