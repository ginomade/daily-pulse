
import React, { useState } from 'react';
import { Activity, DAYS_SHORT, DayOfWeek } from '../types';
import { Plus, Trash2, Calendar } from 'lucide-react';

interface ConfigViewProps {
  activities: Activity[];
  onAdd: (name: string, days: number[]) => void;
  onDelete: (id: string) => void;
}

const ConfigView: React.FC<ConfigViewProps> = ({ activities, onAdd, onDelete }) => {
  const [newName, setNewName] = useState('');
  const [selectedDays, setSelectedDays] = useState<number[]>([]);

  const toggleDay = (day: number) => {
    setSelectedDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleAdd = () => {
    if (newName.trim() && selectedDays.length > 0) {
      onAdd(newName.trim(), selectedDays);
      setNewName('');
      setSelectedDays([]);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Add Form */}
      <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Calendar size={20} className="text-indigo-600" />
          Nueva Actividad
        </h2>
        
        <div className="space-y-4">
          <input
            type="text"
            placeholder="¿Qué quieres hacer?"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
          
          <div className="flex flex-wrap gap-2">
            {DAYS_SHORT.map((day, index) => (
              <button
                key={day}
                onClick={() => toggleDay(index)}
                className={`flex-1 min-w-[45px] py-2 rounded-lg text-xs font-bold border transition-all ${
                  selectedDays.includes(index)
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          <button
            onClick={handleAdd}
            disabled={!newName.trim() || selectedDays.length === 0}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 transition-all flex justify-center items-center gap-2"
          >
            <Plus size={20} />
            Añadir Actividad
          </button>
        </div>
      </section>

      {/* Activities List */}
      <section>
        <h2 className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-4 px-1">
          Tus Actividades ({activities.length})
        </h2>
        <div className="space-y-3">
          {activities.length === 0 ? (
            <p className="text-center text-slate-400 py-10 italic">Aún no has configurado actividades</p>
          ) : (
            activities.map(activity => (
              <div key={activity.id} className="bg-white p-4 rounded-xl border border-slate-200 flex justify-between items-center group">
                <div>
                  <h3 className="font-semibold text-slate-800">{activity.name}</h3>
                  <div className="flex gap-1 mt-1">
                    {activity.days.sort().map(dayIndex => (
                      <span key={dayIndex} className="text-[10px] uppercase font-bold text-indigo-500 bg-indigo-50 px-1.5 py-0.5 rounded">
                        {DAYS_SHORT[dayIndex]}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => onDelete(activity.id)}
                  className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default ConfigView;
