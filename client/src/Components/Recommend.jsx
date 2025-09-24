import React, { useState, useMemo } from 'react';
import { FiEdit, FiTrash2, FiPlus, FiSave, FiXCircle } from 'react-icons/fi';

// --- 1. Sample data is now hardcoded ---
const demoRecords = [
  { _id: '1', name: 'Alice Johnson', email: 'alice.j@example.com', role: 'Admin' },
  { _id: '2', name: 'Bob Williams', email: 'bob.w@example.com', role: 'User' },
  { _id: '3', name: 'Catherine Brown', email: 'cathy.b@example.com', role: 'Editor' },
  { _id: '4', name: 'David Miller', email: 'david.m@example.com', role: 'User' },
  { _id: '5', name: 'Eva Green', email: 'eva.g@example.com', role: 'Moderator' },
];

// --- Helper Component for Role Badges ---
const RoleBadge = ({ role }) => {
  const baseClasses = "px-2 py-1 text-xs font-semibold leading-tight rounded-full";
  const roleClasses = {
    'Admin': 'bg-blue-100 text-blue-700',
    'Editor': 'bg-green-100 text-green-700',
    'Moderator': 'bg-yellow-100 text-yellow-700',
    'User': 'bg-gray-100 text-gray-700',
  };
  return <span className={`${baseClasses} ${roleClasses[role] || roleClasses['User']}`}>{role}</span>;
};

const Recommend = () => {
  const [records, setRecords] = useState(demoRecords);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null); // ID of the record being edited
  const [editedRecord, setEditedRecord] = useState(null); // Temp state for the record being edited

  // --- 2. Handle CRUD Operations ---
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      setRecords(records.filter((record) => record._id !== id));
    }
  };

  const handleUpdateStart = (record) => {
    setEditingId(record._id);
    setEditedRecord({ ...record }); // Create a copy of the record to edit
  };

  const handleUpdateSave = () => {
    setRecords(records.map(record => record._id === editingId ? editedRecord : record));
    setEditingId(null);
    setEditedRecord(null);
  };
  
  const handleUpdateCancel = () => {
    setEditingId(null);
    setEditedRecord(null);
  };

  const handleInputChange = (e, field) => {
    setEditedRecord({ ...editedRecord, [field]: e.target.value });
  };

  // --- 3. Memoized Filtering for Performance ---
  const filteredRecords = useMemo(() => {
    return records.filter(record =>
      record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.role.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [records, searchTerm]);


  // --- 4. Render UI ---
  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">User Management Dashboard</h1>

        {/* Header with Search and Add Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4">
          <input
            type="text"
            placeholder="Search records..."
            className="w-full sm:w-72 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-colors">
            <FiPlus size={18} />
            Add New Record
          </button>
        </div>

        {/* Table Container */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRecords.map((record) => (
                  <tr key={record._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">
                      {editingId === record._id ? (
                        <input type="text" value={editedRecord.name} onChange={(e) => handleInputChange(e, 'name')} className="px-2 py-1 border rounded-md w-full" />
                      ) : (
                        record.name
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {editingId === record._id ? (
                        <input type="email" value={editedRecord.email} onChange={(e) => handleInputChange(e, 'email')} className="px-2 py-1 border rounded-md w-full" />
                      ) : (
                        record.email
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {editingId === record._id ? (
                        <input type="text" value={editedRecord.role} onChange={(e) => handleInputChange(e, 'role')} className="px-2 py-1 border rounded-md w-full" />
                      ) : (
                        <RoleBadge role={record.role} />
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                      <div className="flex items-center justify-center space-x-4">
                        {editingId === record._id ? (
                          <>
                            <button onClick={handleUpdateSave} className="text-green-600 hover:text-green-900 transition-colors" aria-label="Save"><FiSave size={18} /></button>
                            <button onClick={handleUpdateCancel} className="text-gray-600 hover:text-gray-900 transition-colors" aria-label="Cancel"><FiXCircle size={18} /></button>
                          </>
                        ) : (
                          <>
                            <button onClick={() => handleUpdateStart(record)} className="text-indigo-600 hover:text-indigo-900 transition-colors" aria-label="Update record"><FiEdit size={18} /></button>
                            <button onClick={() => handleDelete(record._id)} className="text-red-600 hover:text-red-900 transition-colors" aria-label="Delete record"><FiTrash2 size={18} /></button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {filteredRecords.length === 0 && (
          <p className="text-center text-gray-500 mt-6">
            {searchTerm ? 'No records match your search.' : 'All records have been deleted.'}
          </p>
        )}
      </div>
    </div>
  );
};

export default Recommend;