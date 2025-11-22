import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../types';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loginUser } from '../store/slices/authSlice';

export const Login: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.PATIENT);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    // Determine name based on role for simulation
    const name = role === UserRole.PROVIDER ? 'Dr. Smith' : 'David Miller';
    
    const resultAction = await dispatch(loginUser({ role, name }));
    if (loginUser.fulfilled.match(resultAction)) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-xl border border-gray-100">
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-sky-100 rounded-full flex items-center justify-center text-sky-600 text-4xl shadow-inner">
            🏥
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-center text-sky-600 mb-8">Welcome Back</h2>
        
        {error && <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">I am a...</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setRole(UserRole.PATIENT)}
                className={`p-3 text-center rounded-lg border transition-all ${
                  role === UserRole.PATIENT
                    ? 'bg-sky-50 border-sky-500 text-sky-700 font-bold ring-2 ring-sky-200'
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                Patient
              </button>
              <button
                type="button"
                onClick={() => setRole(UserRole.PROVIDER)}
                className={`p-3 text-center rounded-lg border transition-all ${
                  role === UserRole.PROVIDER
                    ? 'bg-sky-50 border-sky-500 text-sky-700 font-bold ring-2 ring-sky-200'
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                Provider
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition-all"
              placeholder={role === UserRole.PATIENT ? "patient@example.com" : "doctor@hospital.com"}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 rounded-lg transition-colors shadow-md hover:shadow-lg flex justify-center
              ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : "Login"}
          </button>
        </form>

        <div className="mt-6 text-center space-y-2">
          <a href="#" className="block text-sm text-gray-500 hover:text-sky-600">Forgot Password?</a>
          <button 
            onClick={() => navigate('/register')}
            className="text-sm text-sky-600 hover:underline font-medium"
          >
            Create an Account
          </button>
        </div>
      </div>
    </div>
  );
};