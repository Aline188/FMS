import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Car } from 'lucide-react';
import { vehicleAPI } from '../api/axios';
import SweetLoader from '../components/SweetLoader';
import VehicleForm from './VehicleForm';
import { formatDateTime } from '../utils/helpers';

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchVehicles = async () => {
    try {
      const res = await vehicleAPI.getAll();
      if (res.data.success) setVehicles(res.data.data);
    } catch {}
    finally { setLoading(false); }
  };

  useEffect(() => { fetchVehicles(); }, []);

  const handleFormSuccess = () => {
    setShowForm(false);
    fetchVehicles();
  };

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Vehicles</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Register new fleet vehicles</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" /> Add Vehicle
        </button>
      </motion.div>

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-8">
            <VehicleForm onSuccess={handleFormSuccess} onCancel={() => setShowForm(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {loading ? (
        <div className="flex justify-center py-20"><SweetLoader /></div>
      ) : vehicles.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card text-center py-16">
          <Car className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Vehicles Yet</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">Register your first vehicle to get started.</p>
          <button onClick={() => setShowForm(true)} className="btn-primary">Add Vehicle</button>
        </motion.div>
      ) : (
        <div className="grid gap-4">
          {vehicles.map((vehicle, index) => (
            <motion.div
              key={vehicle._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="card flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center">
                    <Car className="w-5 h-5 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{vehicle.vehicleName}</h3>
                    <p className="text-sm text-gray-500">{vehicle.plateNumber}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-500 dark:text-gray-400">
                  <span>Category: <strong>{vehicle.category}</strong></span>
                  <span>Fuel: <strong>{vehicle.fuelType}</strong></span>
                  <span>Capacity: <strong>{vehicle.capacity} seats</strong></span>
                  <span>Added: {formatDateTime(vehicle.createdAt)}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
