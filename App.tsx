
import React, { useState, useEffect, useCallback } from 'react';
import { Activity, CompletionRecord, TabType, DAYS_NAMES } from './types';
import ConfigView from './components/ConfigView';
import TrackerView from './components/TrackerView';
import { Settings, CheckCircle2, BellRing } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('tracker');
  const [activities, setActivities] = useState<Activity[]>(() => {
    const saved = localStorage.getItem('dp_activities');
    return saved ? JSON.parse(saved) : [];
  });
  const [completions, setCompletions] = useState<CompletionRecord[]>(() => {
    const saved = localStorage.getItem('dp_completions');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist state
  useEffect(() => {
    localStorage.setItem('dp_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('dp_completions', JSON.stringify(completions));
  }, [completions]);

  // Request Notification Permission and Send Alert
  useEffect(() => {
    if ('Notification' in window) {
      Notification.requestPermission();
    }
  }, []);

  const sendReminder = useCallback(() => {
    const today = new Date().getDay();
    const todayActivities = activities.filter(a => a.days.includes(today as any));
    
    if (todayActivities.length > 0 && Notification.permission === 'granted') {
      new Notification('Daily Pulse', {
        body: `¡Hola! Tienes ${todayActivities.length} actividades programadas para hoy ${DAYS_NAMES[today]}.`,
        icon: 'https://cdn-icons-png.flaticon.com/512/2693/2693507.png'
      });
    }
  }, [activities]);

  useEffect(() => {
    // Basic reminder on mount if not already sent this session
    const lastReminder = sessionStorage.getItem('dp_last_reminder');
    const todayStr = new Date().toDateString();
    
    if (lastReminder !== todayStr) {
      sendReminder();
      sessionStorage.setItem('dp_last_reminder', todayStr);
    }
  }, [sendReminder]);

  const addActivity = (name: string, days: number[]) => {
    const newActivity: Activity = {
      id: crypto.randomUUID(),
      name,
      days: days as any,
      createdAt: Date.now(),
    };
    setActivities(prev => [...prev, newActivity]);
  };

  const deleteActivity = (id: string) => {
    setActivities(prev => prev.filter(a => a.id !== id));
    setCompletions(prev => prev.filter(c => c.activityId !== id));
  };

  const toggleCompletion = (activityId: string) => {
    const today = new Date().toISOString().split('T')[0];
    setCompletions(prev => {
      const exists = prev.find(c => c.activityId === activityId && c.date === today);
      if (exists) {
        return prev.filter(c => !(c.activityId === activityId && c.date === today));
      } else {
        return [...prev, { activityId, date: today }];
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col max-w-2xl mx-auto bg-white shadow-xl relative">
      {/* Header */}
      <header className="px-6 pt-8 pb-4 bg-gradient-to-br from-indigo-600 to-violet-700 text-white shadow-lg rounded-b-3xl">
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-2xl font-bold tracking-tight">Daily Pulse</h1>
          <button 
            onClick={sendReminder}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
            title="Enviar Recordatorio"
          >
            <BellRing size={20} />
          </button>
        </div>
        <p className="text-indigo-100 opacity-90 text-sm">
          {new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())}
        </p>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6 pb-24">
        {activeTab === 'tracker' ? (
          <TrackerView 
            activities={activities} 
            completions={completions} 
            onToggle={toggleCompletion} 
          />
        ) : (
          <ConfigView 
            activities={activities} 
            onAdd={addActivity} 
            onDelete={deleteActivity} 
          />
        )}
      </main>

      {/* Tabs */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl bg-white/80 backdrop-blur-lg border-t border-slate-200 px-6 py-4 flex justify-around items-center z-50">
        <button
          onClick={() => setActiveTab('tracker')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'tracker' ? 'text-indigo-600 scale-110' : 'text-slate-400'
          }`}
        >
          <CheckCircle2 size={24} />
          <span className="text-xs font-semibold">Actividades</span>
        </button>
        <button
          onClick={() => setActiveTab('config')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'config' ? 'text-indigo-600 scale-110' : 'text-slate-400'
          }`}
        >
          <Settings size={24} />
          <span className="text-xs font-semibold">Configuración</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
