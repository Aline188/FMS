export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-RW', {
    style: 'currency',
    currency: 'RWF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date) {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateTime(date) {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getTodayString() {
  return new Date().toISOString().split('T')[0];
}

export function validateVehicle(data) {
  const errors = {};
  if (!data.vehicleName?.trim()) errors.vehicleName = 'Vehicle name is required';
  if (!data.plateNumber?.trim()) errors.plateNumber = 'Plate number is required';
  if (!data.category) errors.category = 'Category is required';
  if (!data.fuelType) errors.fuelType = 'Fuel type is required';
  if (!data.capacity || data.capacity < 1) errors.capacity = 'Capacity must be at least 1';
  return errors;
}

export function validateTrip(data) {
  const errors = {};
  if (!data.vehicle) errors.vehicle = 'Vehicle is required';
  if (!data.tripDistance || data.tripDistance <= 0) errors.tripDistance = 'Distance must be greater than 0';
  if (data.transportCost === undefined || data.transportCost < 0) errors.transportCost = 'Cost is required';
  if (!data.tripDate) errors.tripDate = 'Trip date is required';
  return errors;
}

export function validateMaintenance(data) {
  const errors = {};
  if (!data.vehicle) errors.vehicle = 'Vehicle is required';
  if (!data.maintenanceType) errors.maintenanceType = 'Maintenance type is required';
  if (data.maintenanceCost === undefined || data.maintenanceCost < 0) errors.maintenanceCost = 'Cost is required';
  if (!data.maintenanceDate) errors.maintenanceDate = 'Date is required';
  return errors;
}

export function validateLogin(data) {
  const errors = {};
  if (!data.username?.trim()) errors.username = 'Username is required';
  if (!data.password) errors.password = 'Password is required';
  else if (data.password.length < 8) errors.password = 'Password must be at least 8 characters';
  return errors;
}

export function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}
