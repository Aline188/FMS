import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, Wrench } from 'lucide-react';
import { maintenanceAPI } from '../api/axios';
import SweetLoader from '../components/SweetLoader';
import MaintenanceForm from './MaintenanceForm';
import { formatDate, formatCurrency } from '../utils/helpers';
import toast from 'react-hot-toast';

export default function Maintenance() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const fetchRecords = async () => {
    try {
      const res = await maintenanceAPI.getAll();
      if (res.data.success) setRecords(res.data.data);
    } catch {}
    finally { setLoading(false); }
  };

  useEffect(() => { fetchRecords(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this maintenance record?')) return;
    setDeleting(id);
    try {
      const res = await maintenanceAPI.delete(id);
      if (res.data.success) {
        toast.success(res.data.message);
        setRecords((prev) => prev.filter((r) => r._id !== id));
      }
    } catch {}
    finally { setDeleting(null); }
  };

  const handleEdit = (record) => { setEditingRecord(record); setShowForm(true); };
  const handleFormClose = () => { setShowForm(false); setEditingRecord(null); };
  const handleFormSuccess = () => { handleFormClose(); fetchRecords(); };

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Maintenance</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Track vehicle maintenance records</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" /> Add Record
        </button>
      </motion.div>

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-8">
            <MaintenanceForm record={editingRecord} onSuccess={handleFormSuccess} onCancel={handleFormClose} />
          </motion.div>
        )}
      </AnimatePresence>

      {loading ? (
        <div className="flex justify-center py-20"><SweetLoader /></div>
      ) : records.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card text-center py-16">
          <Wrench className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Maintenance Records</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">Log your first maintenance record.</p>
          <button onClick={() => setShowForm(true)} className="btn-primary">Add Record</button>
        </motion.div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="table-header">Vehicle</th>
                <th className="table-header">Type</th>
                <th className="table-header">Cost</th>
                <th className="table-header">Date</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {records.map((record) => (
                <motion.tr key={record._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <td className="table-cell font-medium">{record.vehicle?.vehicleName} <span className="text-gray-400">({record.vehicle?.plateNumber})</span></td>
                  <td className="table-cell"><span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-100 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300">{record.maintenanceType}</span></td>
                  <td className="table-cell">{formatCurrency(record.maintenanceCost)}</td>
                  <td className="table-cell">{formatDate(record.maintenanceDate)}</td>
                  <td className="table-cell">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEdit(record)} className="p-2 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(record._id)} disabled={deleting === record._id} className="p-2 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors disabled:opacity-50">
                        {deleting === record._id ? <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" /> : <Trash2 className="w-4 h-4" />}
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
