import React, { useState } from 'react';
import { PatientCompliance } from '../types';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addPatient, updatePatient } from '../store/slices/providerSlice';

export const ProviderDashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { patients, loading } = useAppSelector(state => state.provider);
  
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Search and Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const [formData, setFormData] = useState({
    patientName: '',
    status: 'COMPLIANT',
    lastVisit: '',
    missedCheckups: 0
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLIANT': return 'bg-green-100 text-green-700';
      case 'AT_RISK': return 'bg-yellow-100 text-yellow-700';
      case 'NON_COMPLIANT': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100';
    }
  };

  // Filter Logic
  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.patientName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || patient.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      patientName: '',
      status: 'COMPLIANT',
      lastVisit: new Date().toISOString().split('T')[0],
      missedCheckups: 0
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (patient: PatientCompliance) => {
    setEditingId(patient.id);
    setFormData({
      patientName: patient.patientName,
      status: patient.status,
      lastVisit: patient.lastVisit,
      missedCheckups: patient.missedCheckups
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const patientData = {
      ...formData,
      status: formData.status as any
    };

    if (editingId) {
      // Update existing
      await dispatch(updatePatient({ id: editingId, ...patientData }));
    } else {
      // Add new
      await dispatch(addPatient({ id: Date.now().toString(), ...patientData }));
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Provider Dashboard</h2>
          <p className="text-gray-500 mt-1">Manage your assigned patients and monitor compliance.</p>
        </div>
        <button 
          onClick={handleOpenAdd}
          className="bg-sky-600 text-white px-4 py-2 rounded-lg shadow hover:bg-sky-700 transition flex items-center gap-2 whitespace-nowrap"
        >
          <span>+</span> Add New Patient
        </button>
      </header>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-sm text-gray-500 font-medium uppercase">Total Patients</div>
          <div className="text-3xl font-bold text-gray-800 mt-2">{patients.length}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-sm text-gray-500 font-medium uppercase">At Risk</div>
          <div className="text-3xl font-bold text-amber-600 mt-2">
            {patients.filter(p => p.status === 'AT_RISK').length}
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-sm text-gray-500 font-medium uppercase">Non-Compliant</div>
          <div className="text-3xl font-bold text-rose-600 mt-2">
            {patients.filter(p => p.status === 'NON_COMPLIANT').length}
          </div>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-gray-400">🔍</span>
          </div>
          <input
            type="text"
            placeholder="Search by patient name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-sky-500 focus:border-sky-500 sm:text-sm transition-colors"
          />
        </div>
        
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <label className="text-sm text-gray-600 font-medium whitespace-nowrap">Status:</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="block w-full md:w-48 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm rounded-lg bg-gray-50 focus:bg-white transition-colors"
          >
            <option value="ALL">All Patients</option>
            <option value="COMPLIANT">Compliant</option>
            <option value="AT_RISK">At Risk</option>
            <option value="NON_COMPLIANT">Non Compliant</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden relative">
        {loading && (
          <div className="absolute inset-0 bg-white bg-opacity-60 z-10 flex items-center justify-center">
             <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-sky-600"></div>
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Compliance Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Visit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Missed Checkups</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPatients.length > 0 ? (
                filteredPatients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-gray-800">{patient.patientName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${getStatusColor(patient.status)}`}>
                        {patient.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {patient.lastVisit}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className={`font-medium ${patient.missedCheckups > 0 ? 'text-rose-600' : 'text-gray-600'}`}>
                        {patient.missedCheckups}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                      <button 
                        onClick={() => handleOpenEdit(patient)}
                        className="text-indigo-600 hover:text-indigo-900 hover:bg-indigo-50 px-2 py-1 rounded transition-colors"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => setSelectedPatient(patient.id)}
                        className="text-sky-600 hover:text-sky-900 hover:bg-sky-50 px-2 py-1 rounded transition-colors"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500 bg-gray-50">
                    <p className="text-lg">No patients found</p>
                    <p className="text-sm mt-1">Try adjusting your search or filter criteria.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm transition-all">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl transform transition-all scale-100">
            <div className="flex justify-between items-center mb-6 border-b pb-4">
              <h3 className="text-xl font-bold text-gray-800">{editingId ? 'Edit Patient' : 'Add New Patient'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 rounded-full p-1 hover:bg-gray-100">✕</button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Patient Name</label>
                <input
                  type="text"
                  required
                  value={formData.patientName}
                  onChange={(e) => setFormData({...formData, patientName: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Compliance Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                >
                  <option value="COMPLIANT">Compliant</option>
                  <option value="AT_RISK">At Risk</option>
                  <option value="NON_COMPLIANT">Non Compliant</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Visit</label>
                  <input
                    type="date"
                    required
                    value={formData.lastVisit}
                    onChange={(e) => setFormData({...formData, lastVisit: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Missed Checkups</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.missedCheckups}
                    onChange={(e) => setFormData({...formData, missedCheckups: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="pt-6 flex space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 font-medium transition-colors shadow-md flex justify-center items-center"
                >
                  {loading ? <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2"></span> : null}
                  {editingId ? 'Save Changes' : 'Add Patient'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm transition-all">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-2xl transform transition-all scale-100">
            <div className="flex justify-between items-start mb-6 border-b pb-4">
              <h3 className="text-xl font-bold text-gray-800">Patient Details</h3>
              <button onClick={() => setSelectedPatient(null)} className="text-gray-400 hover:text-gray-600 rounded-full p-1 hover:bg-gray-100">✕</button>
            </div>
            <div className="space-y-6">
               <div className="flex items-center justify-between p-5 bg-gray-50 rounded-xl border border-gray-100">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Patient Name</p>
                    <p className="font-bold text-xl text-gray-800">{patients.find(p => p.id === selectedPatient)?.patientName}</p>
                  </div>
                  <div className={`px-4 py-1.5 rounded-full text-sm font-bold shadow-sm ${getStatusColor(patients.find(p => p.id === selectedPatient)?.status || '')}`}>
                    {patients.find(p => p.id === selectedPatient)?.status.replace('_', ' ')}
                  </div>
               </div>
               
               <div className="grid grid-cols-2 gap-4">
                 <div className="p-4 border border-gray-200 rounded-xl bg-white">
                   <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Last Visit</p>
                   <p className="font-semibold text-gray-800">{patients.find(p => p.id === selectedPatient)?.lastVisit}</p>
                 </div>
                 <div className="p-4 border border-gray-200 rounded-xl bg-white">
                   <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Missed Checkups</p>
                   <p className="font-semibold text-gray-800">{patients.find(p => p.id === selectedPatient)?.missedCheckups}</p>
                 </div>
               </div>

               <div className="pt-6 border-t flex justify-end space-x-3">
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium transition-colors">
                    Send Message
                  </button>
                  <button 
                    onClick={() => {
                      const p = patients.find(pt => pt.id === selectedPatient);
                      if(p) {
                        setSelectedPatient(null);
                        handleOpenEdit(p);
                      }
                    }} 
                    className="px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 font-medium shadow transition-colors"
                  >
                    Edit Patient
                  </button>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};