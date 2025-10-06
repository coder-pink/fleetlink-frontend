import { useState } from "react";
import api from "../api/api";

export default function AddVehiclePage() {
  const [formData, setFormData] = useState({
    name: "",
    capacityKg: "",
    tyres: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const response = await api.post("/vehicles", {
        name: formData.name.trim(),
        capacityKg: Number(formData.capacityKg),
        tyres: Number(formData.tyres),
      });

      setMessage(` Vehicle "${response.data.name}" added successfully!`);
      setFormData({ name: "", capacityKg: "", tyres: "" });
    } catch (err) {
      if (err.response) {
        setError(`${err.response.data.error || "Failed to add vehicle."}`);
      } else {
        setError("Network error. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-6">
      <h2 className="text-2xl font-semibold mb-4 text-center text-blue-600">
        Add New Vehicle
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Vehicle Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            placeholder="e.g. Tata Ace"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Capacity (Kg)</label>
          <input
            type="number"
            name="capacityKg"
            value={formData.capacityKg}
            onChange={handleChange}
            required
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            placeholder="e.g. 1000"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Tyres</label>
          <input
            type="number"
            name="tyres"
            value={formData.tyres}
            onChange={handleChange}
            required
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            placeholder="e.g. 4"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Adding..." : "Add Vehicle"}
        </button>
      </form>

      {message && <p className="mt-4 text-green-600 font-medium">{message}</p>}
      {error && <p className="mt-4 text-red-600 font-medium">{error}</p>}
    </div>
  );
}
