import { useState } from "react";
import api from "../api/api";

export default function SearchBookPage() {
  const [formData, setFormData] = useState({
    capacityRequired: "",
    fromPincode: "",
    toPincode: "",
    startTime: "",
  });

  const [loading, setLoading] = useState(false);
  const [vehicles, setVehicles] = useState([]);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // search available vehicles
  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    setVehicles([]);

    try {
      const res = await api.get("/vehicles/available", {
        params: {
          capacityRequired: formData.capacityRequired,
          fromPincode: formData.fromPincode,
          toPincode: formData.toPincode,
          startTime: formData.startTime,
        },
      });
      setVehicles(res.data);
      if (res.data.length === 0) {
        setMessage("No vehicles available for the given criteria.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch available vehicles.");
    } finally {
      setLoading(false);
    }
  };

  // book a vehicle
  const handleBook = async (vehicleId) => {
    setBookingLoading(vehicleId);
    setMessage(null);
    setError(null);

    try {
      const res = await api.post("/bookings", {
        vehicleId,
        fromPincode: formData.fromPincode,
        toPincode: formData.toPincode,
        startTime: formData.startTime,
        customerId: "CUST001", // static for demo
      });
      setMessage(`Booking confirmed for ${res.data.vehicleId.name || "vehicle"}`);
    } catch (err) {
      if (err.response?.status === 409) {
        setError("Vehicle became unavailable (booking conflict).");
      } else {
        setError("Failed to create booking.");
      }
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6">
      <h2 className="text-2xl font-semibold mb-4 text-blue-600 text-center">
        Search & Book Vehicle
      </h2>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block font-medium mb-1">Capacity Required (kg)</label>
          <input
            type="number"
            name="capacityRequired"
            value={formData.capacityRequired}
            onChange={handleChange}
            required
            className="w-full border rounded-md px-3 py-2 focus:ring focus:ring-blue-300"
            placeholder="e.g. 500"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">From Pincode</label>
          <input
            type="text"
            name="fromPincode"
            value={formData.fromPincode}
            onChange={handleChange}
            required
            className="w-full border rounded-md px-3 py-2 focus:ring focus:ring-blue-300"
            placeholder="e.g. 560001"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">To Pincode</label>
          <input
            type="text"
            name="toPincode"
            value={formData.toPincode}
            onChange={handleChange}
            required
            className="w-full border rounded-md px-3 py-2 focus:ring focus:ring-blue-300"
            placeholder="e.g. 560020"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Start Date & Time</label>
          <input
            type="datetime-local"
            name="startTime"
            value={formData.startTime}
            onChange={handleChange}
            required
            className="w-full border rounded-md px-3 py-2 focus:ring focus:ring-blue-300"
          />
        </div>

        <div className="md:col-span-2 text-center">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Searching..." : "Search Availability"}
          </button>
        </div>
      </form>

      {/* Messages */}
      {message && <p className="text-green-600 font-medium mb-4 text-center">{message}</p>}
      {error && <p className="text-red-600 font-medium mb-4 text-center">{error}</p>}

      {/* Results */}
      {vehicles.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold mb-2">Available Vehicles</h3>
          {vehicles.map((v) => (
            <div
              key={v._id}
              className="border rounded-lg p-4 flex justify-between items-center hover:shadow-md transition"
            >
              <div>
                <p className="font-semibold">{v.name}</p>
                <p className="text-sm text-gray-600">Capacity: {v.capacityKg} kg</p>
                <p className="text-sm text-gray-600">Tyres: {v.tyres}</p>
                <p className="text-sm text-gray-600">
                  Estimated Ride Duration: {v.estimatedRideDurationHours} hrs
                </p>
              </div>
              <button
                onClick={() => handleBook(v._id)}
                disabled={bookingLoading === v._id}
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 disabled:opacity-50"
              >
                {bookingLoading === v._id ? "Booking..." : "Book Now"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
