
import React, { useState } from 'react';
import { Plus, Edit2, Zap, Save, RefreshCw, BarChart2 } from 'lucide-react';
import { TN_DISTRICTS, MOCK_ROADS } from '../constants';
import { Road } from '../types';
import { predictRoadMetrics } from '../services/ai';

const EngineerPanel: React.FC = () => {
  const [roads, setRoads] = useState<Road[]>(MOCK_ROADS);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isPredicting, setIsPredicting] = useState(false);

  const [formData, setFormData] = useState<Partial<Road>>({
    name: '',
    district: TN_DISTRICTS[0],
    city: '',
    type: 'Local',
    width: 0,
    surface: 'Asphalt'
  });

  const handlePredict = async () => {
    setIsPredicting(true);
    try {
      const result = await predictRoadMetrics(formData);
      setFormData(prev => ({
        ...prev,
        capacity: result.predictedCapacity,
        condition: result.predictedCondition
      }));
    } catch (err) {
      console.error(err);
    } finally {
      setIsPredicting(false);
    }
  };

  const handleSave = () => {
    const newRoad: Road = {
      ...formData as Road,
      id: editingId || Math.random().toString(36).substr(2, 9),
      lat: 13.0 + Math.random(),
      lng: 80.2 + Math.random()
    };

    if (editingId) {
      setRoads(roads.map(r => r.id === editingId ? newRoad : r));
    } else {
      setRoads([newRoad, ...roads]);
    }
    setEditingId(null);
    setIsAdding(false);
    setFormData({ district: TN_DISTRICTS[0], type: 'Local', surface: 'Asphalt' });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Infrastructure Management</h2>
          <p className="text-slate-500">Design and monitor road networks across Tamil Nadu</p>
        </div>
        {!isAdding && !editingId && (
          <button 
            onClick={() => setIsAdding(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-xl shadow-lg shadow-blue-200 font-bold hover:bg-blue-700 transition-all active:scale-95"
          >
            <Plus size={20} />
            <span>New Road Design</span>
          </button>
        )}
      </div>

      {(isAdding || editingId) ? (
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold">{editingId ? 'Edit Road Details' : 'Design New Road'}</h3>
            <button 
              onClick={() => { setIsAdding(false); setEditingId(null); }}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <RefreshCw size={20} className="text-slate-400" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Road Name</label>
                <input 
                  type="text"
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  placeholder="e.g. GST Road Extension"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">District</label>
                  <select 
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                    value={formData.district}
                    onChange={e => setFormData({...formData, district: e.target.value})}
                  >
                    {TN_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">City</label>
                  <input 
                    type="text"
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                    value={formData.city}
                    onChange={e => setFormData({...formData, city: e.target.value})}
                    placeholder="City name"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Road Type</label>
                  <select 
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                    value={formData.type}
                    onChange={e => setFormData({...formData, type: e.target.value as any})}
                  >
                    <option>National Highway</option>
                    <option>State Highway</option>
                    <option>District Road</option>
                    <option>Local</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Width (m)</label>
                  <input 
                    type="number"
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                    value={formData.width}
                    onChange={e => setFormData({...formData, width: Number(e.target.value)})}
                  />
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl flex flex-col justify-between border border-slate-100">
               <div>
                 <h4 className="font-bold flex items-center mb-4">
                   <Zap size={20} className="text-blue-600 mr-2" />
                   Smart Prediction
                 </h4>
                 <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-slate-500">Predicted Capacity</span>
                      <span className="text-slate-900 font-bold">{formData.capacity || '--'} vph</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-slate-500">Est. Condition</span>
                      <span className="text-slate-900 font-bold">{formData.condition || '--'}%</span>
                    </div>
                 </div>
               </div>
               <button 
                type="button"
                disabled={isPredicting}
                onClick={handlePredict}
                className="w-full mt-6 py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-black transition-all flex items-center justify-center disabled:opacity-50"
               >
                 {isPredicting ? <RefreshCw className="animate-spin mr-2" /> : <BarChart2 size={18} className="mr-2" />}
                 Run AI Forecast
               </button>
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={handleSave}
              className="flex-1 py-4 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 transition-all shadow-lg"
            >
              {editingId ? 'Update Infrastructure' : 'Authorize Construction'}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {roads.map(road => (
            <div key={road.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-blue-200 transition-all">
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 font-black">
                  {road.district.substring(0,2).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-bold text-slate-900">{road.name}</h4>
                    <span className="px-2 py-0.5 bg-slate-100 text-[10px] font-bold text-slate-400 rounded uppercase tracking-tighter">
                      {road.type}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-medium">{road.city}, {road.district} District</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center text-xs font-bold">
                      <div className="w-2 h-2 rounded-full bg-green-500 mr-1.5"></div>
                      {road.condition}% Good
                    </div>
                    <div className="text-[10px] text-slate-300">|</div>
                    <div className="text-xs font-bold text-slate-600">{road.capacity} vph cap</div>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => { setEditingId(road.id); setFormData(road); }}
                className="p-3 text-slate-400 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-all opacity-0 group-hover:opacity-100"
              >
                <Edit2 size={20} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EngineerPanel;
