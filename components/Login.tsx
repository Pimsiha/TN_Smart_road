
import React, { useState } from 'react';
import { TrafficCone, User, ShieldCheck } from 'lucide-react';
import { UserRole, User as UserType } from '../types';

interface LoginProps {
  onLogin: (user: UserType) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.USER);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth
    const mockUser: UserType = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name: email.split('@')[0].replace(/\./g, ' '),
      role
    };
    onLogin(mockUser);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white overflow-hidden">
      {/* Left Decoration */}
      <div className="hidden md:flex md:w-1/2 bg-blue-600 p-12 flex-col justify-between relative overflow-hidden">
        <div className="relative z-10">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 mb-8 shadow-xl">
            <TrafficCone size={32} />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">Tamil Nadu Smart Road Project</h2>
          <p className="text-blue-100 text-lg max-w-md">
            Revolutionizing state infrastructure through AI-driven insights, 
            real-time tracking, and sustainable maintenance.
          </p>
        </div>
        
        <div className="relative z-10 text-blue-200 text-sm">
          © 2024 TN Department of Highways and Minor Ports
        </div>

        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full -mr-48 -mt-48 opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-700 rounded-full -ml-32 -mb-32 opacity-50"></div>
      </div>

      {/* Right Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center md:text-left">
            <h3 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h3>
            <p className="text-slate-500">Enter your credentials to access the dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4 mb-8">
              <button
                type="button"
                onClick={() => setRole(UserRole.USER)}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-200 ${
                  role === UserRole.USER 
                    ? 'border-blue-600 bg-blue-50 text-blue-600' 
                    : 'border-slate-100 text-slate-500 hover:border-slate-200'
                }`}
              >
                <User size={24} className="mb-2" />
                <span className="text-sm font-semibold">User</span>
              </button>
              <button
                type="button"
                onClick={() => setRole(UserRole.ENGINEER)}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-200 ${
                  role === UserRole.ENGINEER 
                    ? 'border-blue-600 bg-blue-50 text-blue-600' 
                    : 'border-slate-100 text-slate-500 hover:border-slate-200'
                }`}
              >
                <ShieldCheck size={24} className="mb-2" />
                <span className="text-sm font-semibold">Engineer</span>
              </button>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
              <input
                type="email"
                required
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                placeholder="name@tn.gov.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
              <input
                type="password"
                required
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full p-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95"
            >
              Sign In
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            For technical support, contact the <a href="#" className="text-blue-600 font-semibold hover:underline">TN Infrastructure IT Helpdesk</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
