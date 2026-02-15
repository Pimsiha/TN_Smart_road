
import React, { useState } from 'react';
import { Camera, Upload, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { analyzeDamageSeverity } from '../services/ai';
import { MOCK_ROADS } from '../constants';

const DamageReportView: React.FC = () => {
  const [selectedRoad, setSelectedRoad] = useState(MOCK_ROADS[0].id);
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [prediction, setPrediction] = useState<any>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setAnalyzing(true);
    try {
      const base64Data = image.split(',')[1];
      const result = await analyzeDamageSeverity(base64Data);
      setPrediction(result);
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setImage(null);
      setDescription('');
      setPrediction(null);
    }, 3000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900">Report Road Damage</h2>
        <p className="text-slate-500">Help us maintain Tamil Nadu's roads using AI-powered reporting</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Select Road Location</label>
              <select 
                value={selectedRoad}
                onChange={(e) => setSelectedRoad(e.target.value)}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none"
              >
                {MOCK_ROADS.map(r => (
                  <option key={r.id} value={r.id}>{r.name}, {r.city}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Detailed Description</label>
              <textarea
                rows={4}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none"
                placeholder="Describe the potholes, cracks, or damage observed..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Damage Photograph</label>
              <div className="relative group">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="image-upload"
                />
                <label 
                  htmlFor="image-upload"
                  className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-slate-200 rounded-2xl hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer overflow-hidden relative"
                >
                  {image ? (
                    <img src={image} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                  ) : (
                    <>
                      <Camera size={40} className="text-slate-400 mb-2" />
                      <span className="text-slate-500 font-medium">Capture or Upload Image</span>
                    </>
                  )}
                </label>
              </div>
            </div>

            {image && !prediction && !analyzing && (
              <button
                type="button"
                onClick={handleAnalyze}
                className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center"
              >
                <Upload size={18} className="mr-2" />
                Analyze with SmartAI
              </button>
            )}

            {prediction && (
              <button
                type="submit"
                disabled={submitted}
                className={`w-full py-4 text-white font-bold rounded-xl transition-all flex items-center justify-center ${
                  submitted ? 'bg-green-500' : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {submitted ? (
                  <><CheckCircle2 size={18} className="mr-2" /> Reported Successfully</>
                ) : (
                  'Submit Official Report'
                )}
              </button>
            )}
          </form>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm h-full flex flex-col">
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <AlertCircle size={24} className="text-blue-600 mr-2" />
              AI Assessment Results
            </h3>
            
            {!image && (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400 space-y-4">
                <div className="p-6 bg-slate-50 rounded-full">
                  <Camera size={48} />
                </div>
                <p className="text-center font-medium">Upload a photo to see <br/>AI severity analysis</p>
              </div>
            )}

            {analyzing && (
              <div className="flex-1 flex flex-col items-center justify-center space-y-4">
                <Loader2 size={48} className="text-blue-600 animate-spin" />
                <p className="text-slate-500 font-medium">Gemini AI analyzing damage pattern...</p>
              </div>
            )}

            {prediction && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                  <span className="font-semibold text-slate-700">Predicted Severity</span>
                  <span className={`px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest ${
                    prediction.severity === 'High' ? 'bg-red-100 text-red-600' : 
                    prediction.severity === 'Medium' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                  }`}>
                    {prediction.severity}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <span className="text-sm font-semibold text-slate-700">Priority Score</span>
                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                    <div 
                      className="bg-blue-600 h-full transition-all duration-1000" 
                      style={{ width: `${prediction.priorityScore * 10}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
                    <span>Low Priority</span>
                    <span>Critical</span>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl">
                  <p className="text-sm text-blue-900 leading-relaxed">
                    <span className="font-bold">AI Note:</span> {prediction.description}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                    <CheckCircle2 size={24} className="text-green-400" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Automated Dispatch</p>
                    <p className="text-xs text-slate-400">Team notified for verified {prediction.severity} damage.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DamageReportView;
