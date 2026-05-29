import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Route } from 'lucide-react';
import { tripAPI } from '../api/axios';
import SweetLoader from '../components/SweetLoader';
import TripForm from './TripForm';
import { formatDate, formatCurrency } from '../utils/helpers';

export default function Trips() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchTrips = async () => {
    try {
      const res = await tripAPI.getAll();
      if (res.data.success) setTrips(res.data.data);
    } catch {}
    finally { setLoading(false); }
  };

  useEffect(() => { fetchTrips(); }, []);

  const handleFormSuccess = () => { setShowForm(false); fetchTrips(); };

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Trips</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Record new trip details</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" /> Record Trip
        </button>
      </motion.div>

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-8">
            <TripForm onSuccess={handleFormSuccess} onCancel={() => setShowForm(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {loading ? (
        <div className="flex justify-center py-20"><SweetLoader /></div>
      ) : trips.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card text-center py-16">
          <Route className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Trips Recorded</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">Record your first trip to start tracking.</p>
          <button onClick={() => setShowForm(true)} className="btn-primary">Record Trip</button>
        </motion.div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="table-header">Vehicle</th>
                <th className="table-header">Distance (km)</th>
                <th className="table-header">Cost</th>
                <th className="table-header">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {trips.map((trip) => (
                <motion.tr key={trip._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <td className="table-cell font-medium">{trip.vehicle?.vehicleName} <span className="text-gray-400">({trip.vehicle?.plateNumber})</span></td>
                  <td className="table-cell">{trip.tripDistance.toLocaleString()} km</td>
                  <td className="table-cell">{formatCurrency(trip.transportCost)}</td>
                  <td className="table-cell">{formatDate(trip.tripDate)}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
