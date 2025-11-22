import React, { useState } from 'react';
import { User } from '../types';

interface ProfileProps {
  user: User;
}

export const Profile: React.FC<ProfileProps> = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    allergies: user.allergies?.join(', ') || '',
    medications: user.medications?.join(', ') || ''
  });

  const handleSave = () => {
    // In a real app, API call here
    setIsEditing(false);
    alert("Profile updated!");
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">My Profile</h2>
        <button
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className={`px-6 py-2 rounded-lg font-medium shadow transition-colors ${
            isEditing ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-white text-sky-600 border border-sky-600 hover:bg-sky-50'
          }`}
        >
          {isEditing ? 'Save Changes' : 'Edit Profile'}
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
            
            <div className="sm:col-span-6 flex items-center space-x-6 mb-4">
              <div className="h-24 w-24 bg-gray-200 rounded-full flex items-center justify-center text-2xl text-gray-400">
                {formData.name.charAt(0)}
              </div>
              <div>
                 <p className="text-sm font-medium text-gray-500">Profile Photo</p>
                 <button className="text-sky-600 text-sm hover:underline">Change</button>
              </div>
            </div>

            <div className="sm:col-span-3">
              <label className="block text-sm font-medium text-gray-700">Full name</label>
              <div className="mt-1">
                <input
                  type="text"
                  disabled={!isEditing}
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm border p-2 disabled:bg-gray-50"
                />
              </div>
            </div>

            <div className="sm:col-span-3">
              <label className="block text-sm font-medium text-gray-700">Email address</label>
              <div className="mt-1">
                <input
                  type="email"
                  disabled={!isEditing}
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm border p-2 disabled:bg-gray-50"
                />
              </div>
            </div>

            <div className="sm:col-span-6 border-t border-gray-100 pt-6 mt-2">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Medical Information</h3>
            </div>

            <div className="sm:col-span-6">
              <label className="block text-sm font-medium text-gray-700">Allergies</label>
              <div className="mt-1">
                <input
                  type="text"
                  disabled={!isEditing}
                  value={formData.allergies}
                  onChange={(e) => setFormData({...formData, allergies: e.target.value})}
                  placeholder="e.g. Peanuts, Penicillin"
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm border p-2 disabled:bg-gray-50"
                />
              </div>
            </div>

            <div className="sm:col-span-6">
              <label className="block text-sm font-medium text-gray-700">Current Medications</label>
              <div className="mt-1">
                <textarea
                  rows={3}
                  disabled={!isEditing}
                  value={formData.medications}
                  onChange={(e) => setFormData({...formData, medications: e.target.value})}
                  placeholder="List your current medications..."
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm border p-2 disabled:bg-gray-50"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};