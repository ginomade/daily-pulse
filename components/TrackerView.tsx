
import React from 'react';
import { Activity, CompletionRecord, DAYS_NAMES } from '../types';
import { CheckCircle2, Circle, ListTodo } from 'lucide-react';

interface TrackerViewProps {
  activities: Activity[];
  completions: CompletionRecord[];
  onToggle: (id: string) => void;
}

const TrackerView: React.FC<TrackerViewProps> = ({ activities, completions, onToggle }) => {
  const today = new Date().getDay();
  const todayStr = new Date().toISOString().split('T')[0];
  
  const todayActivities = activities.filter(a => a.days.includes(today as any));
  const completedCount = todayActivities.filter(a => 
    completions.some(c => c.activityId === a.id && c.date === todayStr)
  ).length;

  const progress = todayActivities.length > 0 
    ? Math.round((completedCount / todayActivities.length) * 100) 
    : 0;

  return (
    <div className="space-y-6">
      {/* Progress Summary */}
      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
        <div className="flex justify-between items-end mb-3">
          <div>
            <h2 className="text-slate-500 text-sm font-medium uppercase tracking-wider">Hoy</h2>
            <p className="text-2xl font-bold text-slate-800">Tu progreso</p>
          </div>
          <span className="text-indigo-600 font-bold text-3xl">{progress}%</span>
        </div>
        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-600 transition-all duration-500 ease-out" 
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-sm text-slate-500">
          {completedCount} de {todayActivities.length} actividades completadas
        </p>
      </div>

      <div className="space-y-3">
        {todayActivities.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <ListTodo size={48} className="mb-4 opacity-20" />
            <p className="text-lg">No hay actividades para hoy</p>
            <p className="text-sm">Agrega algunas en la pestaña de configuración</p>
          </div>
        ) : (
          todayActivities.map(activity => {
            const isCompleted = completions.some(
              c => c.activityId === activity.id && c.date === todayStr
            );
            return (
              <button
                key={activity.id}
                onClick={() => onToggle(activity.id)}
                className={`w-full flex items-center p-4 rounded-xl border transition-all duration-200 text-left ${
                  isCompleted 
                    ? 'bg-indigo-50 border-indigo-200' 
                    : 'bg-white border-slate-200 hover:border-indigo-300'
                }`}
              >
                <div className={`mr-4 transition-colors ${isCompleted ? 'text-indigo-600' : 'text-slate-300'}`}>
                  {isCompleted ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                </div>
                <div className="flex-1">
                  <h3 className={`font-semibold ${isCompleted ? 'text-indigo-900 line-through opacity-70' : 'text-slate-800'}`}>
                    {activity.name}
                  </h3>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};

export default TrackerView;
