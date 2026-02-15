
import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  MapPin, 
  Navigation, 
  TrendingUp, 
  Bus as BusIcon, 
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { MOCK_ROADS, MOCK_SIGNALS, MOCK_BUSES } from '../constants';
import { Signal, Bus } from '../types';

const Dashboard: React.FC = () => {
  const [signals, setSignals] = useState<Signal[]>(MOCK_SIGNALS);
  const [buses, setBuses] = useState<Bus[]>(MOCK_BUSES);

  // Fake live timer
  useEffect(() => {
    const interval = setInterval(() => {
      setSignals(prev => prev.map(s => ({
        ...s,
        nextChange: s.nextChange > 1 ? s.nextChange - 1 : 45 + Math.floor(Math.random() * 30)
      })));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const congestionData = [
    { time: '08:00', level: 85 },
    { time: '10:00', level: 60 },
    { time: '12:00', level: 45 },
    { time: '14:00', level: 55 },
    { time: '16:00', level: 70 },
    { time: '18:00', level: 95 },
    { time: '20:00', level: 65 },
  ];

  const StatCard = ({ title, value, sub, icon: Icon, color }: any) => (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={24} />
        </div>
        <div className="flex items-center text-green-500 text-xs font-bold">
          <TrendingUp size={14} className="mr-1" />
          +12%
        </div>
      </div>
      <p className="text-slate-400 text-sm font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
      <p className="text-xs text-slate-400 mt-2">{sub}</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Live Traffic Advisory</h2>
          <p className="text-slate-500">Real-time signal predictions and public transport tracking across TN</p>
        </div>
        <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-xl border border-slate-100 shadow-sm">
          <Clock size={18} className="text-blue-600" />
          <span className="font-semibold text-slate-700">{new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Avg. Congestion" 
          value="42%" 
          sub="Across major TN cities" 
          icon={Navigation} 
          color="bg-blue-50 text-blue-600" 
        />
        <StatCard 
          title="Active Buses" 
          value="1,240" 
          sub="MTC & SETC fleets" 
          icon={BusIcon} 
          color="bg-orange-50 text-orange-600" 
        />
        <StatCard 
          title="Repair Reports" 
          value="18" 
          sub="Resolved in last 24h" 
          icon={AlertCircle} 
          color="bg-red-50 text-red-600" 
        />
        <StatCard 
          title="Smart Signals" 
          value="450" 
          sub="AI optimized timings" 
          icon={TrendingUp} 
          color="bg-green-50 text-green-600" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Signal Prediction List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h4 className="text-lg font-bold flex items-center">
                <Clock className="mr-2 text-blue-600" size={20} />
                Smart Signal Advisory
              </h4>
              <button className="text-blue-600 text-sm font-semibold hover:underline">View All</button>
            </div>
            <div className="space-y-4">
              {signals.map(signal => (
                <div key={signal.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl group hover:bg-slate-100 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full animate-pulse ${
                      signal.currentStatus === 'GREEN' ? 'bg-green-500' : 'bg-red-500'
                    }`} />
                    <div>
                      <p className="font-bold text-slate-900">{signal.location}</p>
                      <p className="text-xs text-slate-400">Road ID: {signal.roadId}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-xl font-black ${
                      signal.currentStatus === 'GREEN' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {signal.nextChange}s
                    </p>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Time Remaining</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h4 className="text-lg font-bold mb-6">Daily Traffic Volume</h4>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={congestionData}>
                  <defs>
                    <linearGradient id="colorLevel" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#003cff" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#003cff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="level" stroke="#003cff" strokeWidth={3} fillOpacity={1} fill="url(#colorLevel)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bus Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h4 className="text-lg font-bold mb-6 flex items-center">
              <BusIcon className="mr-2 text-orange-600" size={20} />
              Nearby Transit
            </h4>
            <div className="space-y-6">
              {buses.map(bus => (
                <div key={bus.id} className="relative pl-6 border-l-2 border-slate-100">
                  <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-blue-600" />
                  <div className="flex justify-between items-start mb-1">
                    <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs font-bold uppercase">
                      Route {bus.routeNumber}
                    </span>
                    <span className="text-slate-400 text-xs font-medium">ETA {bus.eta} min</span>
                  </div>
                  <p className="font-bold text-slate-900 truncate">Next: {bus.nextStop}</p>
                </div>
              ))}
              <button className="w-full py-3 bg-slate-50 text-slate-600 rounded-xl text-sm font-bold flex items-center justify-center group hover:bg-slate-100 transition-colors">
                Open Bus Finder
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-3xl text-white shadow-lg shadow-blue-200">
            <h4 className="font-bold mb-2">Smart Rerouting</h4>
            <p className="text-blue-100 text-xs mb-4">A blockage detected on GST Road. AI suggests OMR bypass.</p>
            <button className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-xl text-sm font-bold transition-colors">
              View Reroute Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
