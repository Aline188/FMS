import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Car, Route, Wrench, DollarSign, TrendingUp, Calendar } from 'lucide-react';
import { maintenanceAPI } from '../api/axios';
import SweetLoader from '../components/SweetLoader';
import { formatCurrency } from '../utils/helpers';

function StatCard({ icon: Icon, label, value, color, sub }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
          {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
        </div>
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await maintenanceAPI.getDashboardStats();
        if (res.data.success) {
          setStats(res.data.data);
        }
      } catch {
        // handled by axios
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="page-container flex items-center justify-center"><SweetLoader /></div>;

  return (
    <div className="page-container">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Overview of SwiftWheels fleet operations</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Car}
          label="Total Vehicles"
          value={stats?.vehicleCount || 0}
          color="bg-blue-500"
          sub="Registered fleet"
        />
        <StatCard
          icon={Route}
          label="Total Trips"
          value={stats?.tripCount || 0}
          color="bg-green-500"
          sub={stats?.todayTrips ? `${stats.todayTrips} today` : 'No trips today'}
        />
        <StatCard
          icon={Wrench}
          label="Maintenance Records"
          value={stats?.maintenanceCount || 0}
          color="bg-purple-500"
          sub="All time records"
        />
        <StatCard
          icon={DollarSign}
          label="Total Trip Revenue"
          value={formatCurrency(stats?.totalTripCost || 0)}
          color="bg-orange-500"
          sub="Cumulative revenue"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-orange-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Actions</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <a href="/vehicles" className="p-4 rounded-xl bg-orange-50 dark:bg-orange-900/10 hover:bg-orange-100 dark:hover:bg-orange-900/20 transition-colors text-center">
              <Car className="w-6 h-6 text-orange-500 mx-auto mb-1" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Manage Vehicles</span>
            </a>
            <a href="/trips" className="p-4 rounded-xl bg-green-50 dark:bg-green-900/10 hover:bg-green-100 dark:hover:bg-green-900/20 transition-colors text-center">
              <Route className="w-6 h-6 text-green-500 mx-auto mb-1" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Record Trips</span>
            </a>
            <a href="/maintenance" className="p-4 rounded-xl bg-purple-50 dark:bg-purple-900/10 hover:bg-purple-100 dark:hover:bg-purple-900/20 transition-colors text-center">
              <Wrench className="w-6 h-6 text-purple-500 mx-auto mb-1" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Log Maintenance</span>
            </a>
            <a href="/reports" className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/10 hover:bg-blue-100 dark:hover:bg-blue-900/20 transition-colors text-center">
              <Calendar className="w-6 h-6 text-blue-500 mx-auto mb-1" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">View Reports</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-orange-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Maintenance Cost</h2>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {formatCurrency(stats?.totalMaintenanceCost || 0)}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Total maintenance expenditure</p>
          <div className="mt-4 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-gradient-to-r from-orange-500 to-orange-600 rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
