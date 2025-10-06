import { useEffect, useState } from "react";
import api from "../api/api";

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [cancelingId, setCancelingId] = useState(null);

  const customerId = "CUST001"; // Demo ID 

  
  const fetchBookings = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get("/bookings", {
        params: { customerId },
      });
      setBookings(res.data);
      if (res.data.length === 0) {
        setMessage("No bookings found.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);


  const handleCancel = async (id) => {
    setCancelingId(id);
    setError(null);
    setMessage(null);

    try {
      await api.delete(`/bookings/${id}`);
      setMessage("Booking canceled successfully.");
      fetchBookings(); // Refresh list
    } catch (err) {
      console.error(err);
      setError("Failed to cancel booking.");
    } finally {
      setCancelingId(null);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6">
      <h2 className="text-2xl font-semibold mb-4 text-blue-600 text-center">
        My Bookings
      </h2>

      {loading && <p className="text-center text-gray-500">Loading bookings...</p>}
      {error && <p className="text-red-600 text-center mb-4">{error}</p>}
      {message && <p className="text-green-600 text-center mb-4">{message}</p>}

      {bookings.length > 0 && (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div
              key={b._id}
              className="border rounded-lg p-4 flex justify-between items-center hover:shadow-md transition"
            >
              <div>
                <p className="font-semibold text-lg">{b.vehicleId?.name}</p>
                <p className="text-sm text-gray-600">
                  From: {b.fromPincode} → To: {b.toPincode}
                </p>
                <p className="text-sm text-gray-600">
                  Start: {new Date(b.startTime).toLocaleString()}
                </p>
                <p className="text-sm">
                  Status:{" "}
                  <span
                    className={`font-semibold ${
                      b.status === "Canceled"
                        ? "text-red-500"
                        : "text-green-600"
                    }`}
                  >
                    {b.status}
                  </span>
                </p>
              </div>
              {b.status !== "Canceled" && (
                <button
                  onClick={() => handleCancel(b._id)}
                  disabled={cancelingId === b._id}
                  className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 disabled:opacity-50"
                >
                  {cancelingId === b._id ? "Canceling..." : "Cancel"}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
