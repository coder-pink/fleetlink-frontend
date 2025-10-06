import { useEffect, useState } from "react";
import api from "../../api/api";

export default function AdminVehiclesPage() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState(null);

  const fetchVehicles = async () => {
    try {
      const res = await api.get("/vehicles");
      setVehicles(res.data);
    } catch (err) {
      console.error(err);
      setMessage("Failed to load vehicles.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchVehicles(); }, []);

  const handleEdit = (v) => {
    setEditingId(v._id);
    setFormData({ name: v.name, capacityKg: v.capacityKg, tyres: v.tyres });
  };

  const handleSave = async (id) => {
    try {
      await api.put(`/vehicles/${id}`, formData);
      setMessage("Vehicle updated.");
      setEditingId(null);
      fetchVehicles();
    } catch {
      setMessage("Update failed.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this vehicle?")) return;
    try {
      await api.delete(`/vehicles/${id}`);
      setMessage("Vehicle deleted.");
      fetchVehicles();
    } catch {
      setMessage("Deletion failed.");
    }
  };

  if (loading) return <p className="text-center">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl p-6 shadow">
      <h2 className="text-2xl font-bold text-blue-600 mb-4 text-center">Manage Vehicles</h2>
      {message && <p className="text-center mb-4">{message}</p>}
      <div className="space-y-4">
        {vehicles.map((v) => (
          <div key={v._id} className="flex justify-between items-center border-b py-3">
            {editingId === v._id ? (
              <div className="flex gap-3 items-center">
                <input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="border px-2 py-1 rounded"
                />
                <input
                  type="number"
                  value={formData.capacityKg}
                  onChange={(e) => setFormData({ ...formData, capacityKg: e.target.value })}
                  className="border px-2 py-1 rounded w-24"
                />
                <input
                  type="number"
                  value={formData.tyres}
                  onChange={(e) => setFormData({ ...formData, tyres: e.target.value })}
                  className="border px-2 py-1 rounded w-16"
                />
                <button
                  onClick={() => handleSave(v._id)}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  Save
                </button>
              </div>
            ) : (
              <>
                <div>
                  <p className="font-semibold">{v.name}</p>
                  <p className="text-sm text-gray-500">{v.capacityKg} Kg | {v.tyres} Tyres</p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => handleEdit(v)} className="text-blue-600">Edit</button>
                  <button onClick={() => handleDelete(v._id)} className="text-red-600">Delete</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
