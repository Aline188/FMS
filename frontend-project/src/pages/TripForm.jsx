import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, X } from 'lucide-react';
import { tripAPI, vehicleAPI } from '../api/axios';
import { validateTrip, getTodayString } from '../utils/helpers';
import toast from 'react-hot-toast';

export default function TripForm({ onSuccess, onCancel }) {
  const [vehicles, setVehicles] = useState([]);
  const [formData, setFormData] = useState({
    vehicle: '',
    tripDistance: '',
    transportCost: '',
    tripDate: getTodayString(),
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    vehicleAPI.getAll().then((res) => {
      if (res.data.success) setVehicles(res.data.data);
    }).catch(() => {});
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      ...formData,
      tripDistance: Number(formData.tripDistance),
      transportCost: Number(formData.transportCost),
    };
    const validationErrors = validateTrip(data);
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }

    setLoading(true);
    try {
      const res = await tripAPI.create(data);
      if (res.data.success) {
        toast.success(res.data.message);
        onSuccess();
      }
    } catch {} finally { setLoading(false); }
  };

  return (
    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Record New Trip</h2>
        <button onClick={onCancel} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="label">Vehicle</label>
          <select name="vehicle" value={formData.vehicle} onChange={handleChange} className={`input-field ${errors.vehicle ? 'input-error' : ''}`}>
            <option value="">Select a vehicle</option>
            {vehicles.map((v) => <option key={v._id} value={v._id}>{v.vehicleName} ({v.plateNumber})</option>)}
          </select>
          {errors.vehicle && <p className="error-text">{errors.vehicle}</p>}
          {vehicles.length === 0 && <p className="text-xs text-orange-500 mt-1">No vehicles available. Add one first.</p>}
        </div>
        <div>
          <label className="label">Trip Distance (km)</label>
          <input type="number" name="tripDistance" value={formData.tripDistance} onChange={handleChange}
            className={`input-field ${errors.tripDistance ? 'input-error' : ''}`} placeholder="150" step="0.1" min="0.1" />
          {errors.tripDistance && <p className="error-text">{errors.tripDistance}</p>}
        </div>
        <div>
          <label className="label">Transport Cost (RWF)</label>
          <input type="number" name="transportCost" value={formData.transportCost} onChange={handleChange}
            className={`input-field ${errors.transportCost ? 'input-error' : ''}`} placeholder="50000" min="0" />
          {errors.transportCost && <p className="error-text">{errors.transportCost}</p>}
        </div>
        <div>
          <label className="label">Trip Date</label>
          <input type="date" name="tripDate" value={formData.tripDate} onChange={handleChange}
            className={`input-field ${errors.tripDate ? 'input-error' : ''}`} />
          {errors.tripDate && <p className="error-text">{errors.tripDate}</p>}
        </div>
        <div className="flex items-end gap-3">
          <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 w-full">
            {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save className="w-5 h-5" />}
            Save Trip
          </button>
          <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
        </div>
      </form>
    </motion.div>
  );
}
