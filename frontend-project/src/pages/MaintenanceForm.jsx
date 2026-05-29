import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, X } from 'lucide-react';
import { maintenanceAPI, vehicleAPI } from '../api/axios';
import { validateMaintenance, getTodayString } from '../utils/helpers';
import toast from 'react-hot-toast';

const maintenanceTypes = [
  'Oil Change', 'Tire Rotation', 'Brake Repair', 'Engine Service',
  'Battery Replacement', 'Transmission', 'AC Service', 'General Checkup',
  'Body Repair', 'Electrical', 'Other'
];

export default function MaintenanceForm({ record, onSuccess, onCancel }) {
  const [vehicles, setVehicles] = useState([]);
  const [formData, setFormData] = useState({
    vehicle: '',
    maintenanceType: '',
    maintenanceCost: '',
    maintenanceDate: getTodayString(),
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    vehicleAPI.getAll().then((res) => {
      if (res.data.success) setVehicles(res.data.data);
    }).catch(() => {});
    if (record) {
      setFormData({
        vehicle: record.vehicle?._id || '',
        maintenanceType: record.maintenanceType || '',
        maintenanceCost: record.maintenanceCost || '',
        maintenanceDate: record.maintenanceDate ? record.maintenanceDate.split('T')[0] : getTodayString(),
      });
    }
  }, [record]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { ...formData, maintenanceCost: Number(formData.maintenanceCost) };
    const validationErrors = validateMaintenance(data);
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }

    setLoading(true);
    try {
      let res;
      if (record) {
        res = await maintenanceAPI.update(record._id, data);
      } else {
        res = await maintenanceAPI.create(data);
      }
      if (res.data.success) {
        toast.success(res.data.message);
        onSuccess();
      }
    } catch {} finally { setLoading(false); }
  };

  return (
    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          {record ? 'Edit Maintenance' : 'New Maintenance Record'}
        </h2>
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
          <label className="label">Maintenance Type</label>
          <select name="maintenanceType" value={formData.maintenanceType} onChange={handleChange} className={`input-field ${errors.maintenanceType ? 'input-error' : ''}`}>
            <option value="">Select type</option>
            {maintenanceTypes.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          {errors.maintenanceType && <p className="error-text">{errors.maintenanceType}</p>}
        </div>
        <div>
          <label className="label">Maintenance Cost (RWF)</label>
          <input type="number" name="maintenanceCost" value={formData.maintenanceCost} onChange={handleChange}
            className={`input-field ${errors.maintenanceCost ? 'input-error' : ''}`} placeholder="25000" min="0" />
          {errors.maintenanceCost && <p className="error-text">{errors.maintenanceCost}</p>}
        </div>
        <div>
          <label className="label">Maintenance Date</label>
          <input type="date" name="maintenanceDate" value={formData.maintenanceDate} onChange={handleChange}
            className={`input-field ${errors.maintenanceDate ? 'input-error' : ''}`} />
          {errors.maintenanceDate && <p className="error-text">{errors.maintenanceDate}</p>}
        </div>
        <div className="flex items-end gap-3">
          <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 w-full">
            {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save className="w-5 h-5" />}
            {record ? 'Update' : 'Save'} Record
          </button>
          <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
        </div>
      </form>
    </motion.div>
  );
}
