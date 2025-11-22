import React, { useEffect } from 'react';
import { GoalCard } from '../components/GoalCard';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchDailyTip, logGoalProgress, setInitialGoals } from '../store/slices/patientSlice';

export const PatientDashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(state => state.auth);
  const { goals, tip, tipLoading } = useAppSelector(state => state.patient);

  useEffect(() => {
    // Initialize goals from user auth data if patient store is empty
    if (user?.goals && goals.length === 0) {
      dispatch(setInitialGoals(user.goals));
    }
    dispatch(fetchDailyTip());
  }, [dispatch, user, goals.length]);

  const handleLogProgress = (id: string, amount: number) => {
    dispatch(logGoalProgress({ id, amount }));
  };

  if (!user) return null;

  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto">
      <header>
        <h2 className="text-3xl font-bold text-gray-800">Welcome, {user.name}</h2>
        <p className="text-gray-500 mt-1">Here is your wellness overview for today.</p>
      </header>

      {/* Health Tip Section */}
      <div className="bg-gradient-to-r from-indigo-50 to-sky-50 border border-indigo-100 p-6 rounded-xl shadow-sm flex items-start space-x-4">
        <div className="bg-white p-2 rounded-full shadow-sm">
          💡
        </div>
        <div>
          <h3 className="font-bold text-indigo-900 text-sm uppercase tracking-wide mb-1">Health Tip of the Day</h3>
          {tipLoading ? (
            <p className="text-indigo-400 animate-pulse">Thinking of a good tip...</p>
          ) : (
            <p className="text-indigo-700 leading-relaxed">{tip}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Goals Column */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-bold text-gray-700 border-l-4 border-sky-500 pl-3">Wellness Goals</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {goals.map(goal => (
              <GoalCard key={goal.id} goal={goal} onLogProgress={handleLogProgress} />
            ))}
          </div>
        </div>

        {/* Side Column: Reminders */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-700 border-l-4 border-rose-500 pl-3">Preventive Care</h3>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                <span className="bg-rose-100 text-rose-600 p-1 rounded text-xs font-bold mt-1">JAN 23</span>
                <div>
                  <p className="font-semibold text-gray-800">Annual Blood Test</p>
                  <p className="text-sm text-gray-500">City Health Clinic</p>
                </div>
              </li>
              <li className="flex items-start space-x-3 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                <span className="bg-amber-100 text-amber-600 p-1 rounded text-xs font-bold mt-1">FEB 10</span>
                <div>
                  <p className="font-semibold text-gray-800">Dental Checkup</p>
                  <p className="text-sm text-gray-500">Dr. Smile's Office</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};