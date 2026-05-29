import { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, X } from 'lucide-react';
import { vehicleAPI } from '../api/axios';
import { validateVehicle } from '../utils/helpers';
import toast from 'react-hot-toast';

const categories = ['Sedan', 'SUV', 'Bus', 'Truck', 'Van', 'Minibus', 'Other'];
const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'LPG', 'CNG'];

export default function VehicleForm({ onSuccess, onCancel }) {
  const [formData, setFormData] = useState({
    vehicleName: '',
    plateNumber: '',
    category: '',
    fuelType: '',
    capacity: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { ...formData, capacity: Number(formData.capacity) };
    const validationErrors = validateVehicle(data);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const res = await vehicleAPI.create(data);
      if (res.data.success) {
        toast.success(res.data.message);
        onSuccess();
        setFormData({ vehicleName: '', plateNumber: '', category: '', fuelType: '', capacity: '' });
      }
    } catch {}
    finally { setLoading(false); }
  };

  return (
    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Add New Vehicle</h2>
        <button onClick={onCancel} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Vehicle Name</label>
          <input type="text" name="vehicleName" value={formData.vehicleName} onChange={handleChange}
            className={`input-field ${errors.vehicleName ? 'input-error' : ''}`} placeholder="Toyota Hiace" />
          {errors.vehicleName && <p className="error-text">{errors.vehicleName}</p>}
        </div>
        <div>
          <label className="label">Plate Number</label>
          <input type="text" name="plateNumber" value={formData.plateNumber} onChange={handleChange}
            className={`input-field ${errors.plateNumber ? 'input-error' : ''}`} placeholder="RAB 123 A" />
          {errors.plateNumber && <p className="error-text">{errors.plateNumber}</p>}
        </div>
        <div>
          <label className="label">Category</label>
          <select name="category" value={formData.category} onChange={handleChange}
            className={`input-field ${errors.category ? 'input-error' : ''}`}>
            <option value="">Select category</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.category && <p className="error-text">{errors.category}</p>}
        </div>
        <div>
          <label className="label">Fuel Type</label>
          <select name="fuelType" value={formData.fuelType} onChange={handleChange}
            className={`input-field ${errors.fuelType ? 'input-error' : ''}`}>
            <option value="">Select fuel type</option>
            {fuelTypes.map((f) => <option key={f} value={f}>{f}</option>)}
          </select>
          {errors.fuelType && <p className="error-text">{errors.fuelType}</p>}
        </div>
        <div>
          <label className="label">Capacity (seats)</label>
          <input type="number" name="capacity" value={formData.capacity} onChange={handleChange}
            className={`input-field ${errors.capacity ? 'input-error' : ''}`} placeholder="15" min="1" max="100" />
          {errors.capacity && <p className="error-text">{errors.capacity}</p>}
        </div>
        <div className="flex items-end gap-3">
          <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 w-full">
            {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save className="w-5 h-5" />}
            Save Vehicle
          </button>
          <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
        </div>
      </form>
    </motion.div>
  );
}
