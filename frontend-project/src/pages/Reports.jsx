import { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Route, Wrench, Calendar, DollarSign, TrendingUp, Truck } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { tripAPI, maintenanceAPI } from '../api/axios';
import SweetLoader from '../components/SweetLoader';
import { formatCurrency, getTodayString, formatDate } from '../utils/helpers';
import toast from 'react-hot-toast';

const COLORS = ['#F97316', '#EA580C', '#FDBA74', '#FB923C', '#C2410C', '#FFEDD5'];

export default function Reports() {
  const [activeTab, setActiveTab] = useState('daily');
  const [dailyReport, setDailyReport] = useState(null);
  const [maintenanceReport, setMaintenanceReport] = useState(null);
  const [date, setDate] = useState(getTodayString());
  const [loading, setLoading] = useState(false);
  const reportRef = useRef(null);

  const fetchDailyReport = useCallback(async () => {
    setLoading(true);
    try {
      const res = await tripAPI.getDailyReport(date);
      if (res.data.success) setDailyReport(res.data.data);
    } catch {} finally { setLoading(false); }
  }, [date]);

  const fetchMaintenanceReport = useCallback(async () => {
    setLoading(true);
    try {
      const res = await maintenanceAPI.getReport();
      if (res.data.success) setMaintenanceReport(res.data.data);
    } catch {} finally { setLoading(false); }
  }, []);

  useEffect(() => {
    if (activeTab === 'daily') fetchDailyReport();
    else fetchMaintenanceReport();
  }, [activeTab, fetchDailyReport, fetchMaintenanceReport]);

  const handleDownload = () => {
    const content = generateReportText();
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `swiftwheels-report-${getTodayString()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Report downloaded successfully!');
  };

  const generateReportText = () => {
    const lines = [];
    const divider = '='.repeat(60);
    lines.push(divider);
    lines.push('SWIFTWHEELS FLEET MANAGEMENT SYSTEM - REPORT');
    lines.push(`Generated: ${new Date().toLocaleString()}`);
    lines.push(divider);
    lines.push('');

    if (activeTab === 'daily' && dailyReport) {
      lines.push(`DAILY TRIP REPORT - ${dailyReport.date}`);
      lines.push('-'.repeat(40));
      lines.push(`Total Trips: ${dailyReport.totalTrips}`);
      lines.push(`Total Distance: ${dailyReport.totalDistance} km`);
      lines.push(`Total Cost: ${formatCurrency(dailyReport.totalCost)}`);
      lines.push('');
      lines.push('Trip Details:');
      dailyReport.trips.forEach((t, i) => {
        lines.push(`  ${i + 1}. ${t.vehicle?.vehicleName} (${t.vehicle?.plateNumber}) - ${t.tripDistance}km - ${formatCurrency(t.transportCost)}`);
      });
    }

    if (activeTab === 'maintenance' && maintenanceReport) {
      lines.push(`MAINTENANCE STATUS REPORT`);
      lines.push('-'.repeat(40));
      lines.push(`Total Records: ${maintenanceReport.totalRecords}`);
      lines.push(`Total Cost: ${formatCurrency(maintenanceReport.totalMaintenanceCost)}`);
      lines.push('');
      lines.push('Vehicle Maintenance Summary:');
      maintenanceReport.records.forEach((r, i) => {
        lines.push(`  ${i + 1}. ${r.vehicleName} (${r.plateNumber})`);
        lines.push(`     Type: ${r.maintenanceType} | Cost: ${formatCurrency(r.maintenanceCost)} | Date: ${formatDate(r.maintenanceDate)}`);
        if (r.lastTripDistance) lines.push(`     Last Trip: ${r.lastTripDistance}km on ${formatDate(r.lastTripDate)}`);
      });
    }

    lines.push('');
    lines.push(divider);
    lines.push('End of Report');
    return lines.join('\n');
  };

  const getMaintenanceChartData = () => {
    if (!maintenanceReport?.records) return [];
    const grouped = {};
    maintenanceReport.records.forEach((r) => {
      const key = r.maintenanceType;
      grouped[key] = (grouped[key] || 0) + r.maintenanceCost;
    });
    return Object.entries(grouped).map(([name, value]) => ({ name, value }));
  };

  const getDailyChartData = () => {
    if (!dailyReport?.trips) return [];
    const grouped = {};
    dailyReport.trips.forEach((t) => {
      const key = t.vehicle?.vehicleName || 'Unknown';
      grouped[key] = (grouped[key] || 0) + t.tripDistance;
    });
    return Object.entries(grouped).map(([name, distance]) => ({ name, distance }));
  };

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Reports</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Fleet analytics and insights</p>
        </div>
        <button onClick={handleDownload} className="btn-primary flex items-center gap-2">
          <Download className="w-5 h-5" /> Download Report
        </button>
      </motion.div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button onClick={() => setActiveTab('daily')}
          className={`px-6 py-3 rounded-xl font-medium text-sm transition-all duration-200 flex items-center gap-2 ${
            activeTab === 'daily'
              ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}>
          <Calendar className="w-4 h-4" /> Daily Trip Report
        </button>
        <button onClick={() => setActiveTab('maintenance')}
          className={`px-6 py-3 rounded-xl font-medium text-sm transition-all duration-200 flex items-center gap-2 ${
            activeTab === 'maintenance'
              ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}>
          <Wrench className="w-4 h-4" /> Maintenance Status Report
        </button>
      </div>

      <div ref={reportRef}>
        {activeTab === 'daily' && (
          <div className="space-y-6">
            <div className="card">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-orange-500" />
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Daily Trip Report</h2>
              </div>
              <div className="mb-4">
                <label className="label">Select Date</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
                  className="input-field max-w-xs" />
              </div>

              {loading ? (
                <SweetLoader />
              ) : dailyReport ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 rounded-xl bg-orange-50 dark:bg-orange-900/10">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Total Trips</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{dailyReport.totalTrips}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/10">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Total Distance</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{dailyReport.totalDistance.toLocaleString()} km</p>
                    </div>
                    <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/10">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Total Cost</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(dailyReport.totalCost)}</p>
                    </div>
                  </div>

                  {dailyReport.trips.length > 0 && (
                    <div className="h-64 mb-6">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={getDailyChartData()}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 12 }} />
                          <Tooltip />
                          <Bar dataKey="distance" fill="#F97316" radius={[8, 8, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}

                  {dailyReport.trips.length > 0 ? (
                    <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
                      <table className="w-full">
                        <thead className="bg-gray-50 dark:bg-gray-800">
                          <tr>
                            <th className="table-header">Vehicle</th>
                            <th className="table-header">Distance</th>
                            <th className="table-header">Cost</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                          {dailyReport.trips.map((trip, i) => (
                            <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                              <td className="table-cell font-medium">{trip.vehicle?.vehicleName} ({trip.vehicle?.plateNumber})</td>
                              <td className="table-cell">{trip.tripDistance} km</td>
                              <td className="table-cell">{formatCurrency(trip.transportCost)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <Route className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                      <p>No trips recorded for this date</p>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-8 text-gray-500">Select a date to view report</div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'maintenance' && (
          <div className="space-y-6">
            <div className="card">
              <div className="flex items-center gap-2 mb-4">
                <Wrench className="w-5 h-5 text-orange-500" />
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Maintenance Status Report</h2>
                <p className="text-sm text-gray-400 ml-auto">Vehicle Name, Trip Distance, Maintenance Cost & Date</p>
              </div>

              {loading ? (
                <SweetLoader />
              ) : maintenanceReport && maintenanceReport.records.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-900/10">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Total Records</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{maintenanceReport.totalRecords}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/10">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Total Cost</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(maintenanceReport.totalMaintenanceCost)}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    <div className="h-72">
                      <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">Cost by Type</h3>
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={getMaintenanceChartData()} dataKey="value" nameKey="name"
                            cx="50%" cy="50%" outerRadius={80} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                            {getMaintenanceChartData().map((_, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => formatCurrency(value)} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="h-72">
                      <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">Cost Distribution</h3>
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={getMaintenanceChartData()}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                          <YAxis tick={{ fontSize: 12 }} />
                          <Tooltip formatter={(value) => formatCurrency(value)} />
                          <Bar dataKey="value" fill="#F97316" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
                    <table className="w-full">
                      <thead className="bg-gray-50 dark:bg-gray-800">
                        <tr>
                          <th className="table-header">Vehicle Name</th>
                          <th className="table-header">Plate No.</th>
                          <th className="table-header">Maintenance Type</th>
                          <th className="table-header">Cost</th>
                          <th className="table-header">Date</th>
                          <th className="table-header">Last Trip Dist.</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {maintenanceReport.records.map((r, i) => (
                          <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                            <td className="table-cell font-medium">{r.vehicleName}</td>
                            <td className="table-cell text-gray-400">{r.plateNumber}</td>
                            <td className="table-cell">
                              <span className="px-2 py-1 rounded-full text-xs font-medium bg-orange-100 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300">
                                {r.maintenanceType}
                              </span>
                            </td>
                            <td className="table-cell">{formatCurrency(r.maintenanceCost)}</td>
                            <td className="table-cell">{formatDate(r.maintenanceDate)}</td>
                            <td className="table-cell">{r.lastTripDistance ? `${r.lastTripDistance} km` : '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : (
                <div className="text-center py-16">
                  <Wrench className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Maintenance Data</h3>
                  <p className="text-gray-500 dark:text-gray-400">Add maintenance records to see reports.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
