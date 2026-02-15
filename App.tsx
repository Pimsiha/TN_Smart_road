
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Settings, 
  AlertTriangle, 
  BusFront, 
  TrafficCone, 
  User as UserIcon, 
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { AuthState, User, UserRole } from './types';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import EngineerPanel from './components/EngineerPanel';
import MapView from './components/MapView';
import DamageReportView from './components/DamageReportView';

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    isAuthenticated: !!localStorage.getItem('user'),
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogin = (user: User) => {
    localStorage.setItem('user', JSON.stringify(user));
    setAuth({ user, isAuthenticated: true });
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setAuth({ user: null, isAuthenticated: false });
  };

  const SidebarItem = ({ to, icon: Icon, label, engineerOnly = false }: any) => {
    const location = useLocation();
    const isActive = location.pathname === to;
    
    if (engineerOnly && auth.user?.role !== UserRole.ENGINEER) return null;

    return (
      <Link
        to={to}
        onClick={() => setIsSidebarOpen(false)}
        className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 ${
          isActive 
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
            : 'text-slate-600 hover:bg-slate-100'
        }`}
      >
        <Icon size={20} />
        <span className="font-medium">{label}</span>
      </Link>
    );
  };

  if (!auth.isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <div className="flex min-h-screen bg-slate-50">
        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md"
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Sidebar */}
        <aside className={`
          fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 lg:translate-x-0 lg:static
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="flex flex-col h-full p-6">
            <div className="flex items-center space-x-3 mb-10 px-2">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
                <TrafficCone size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 leading-tight">TN Smart</h1>
                <p className="text-xs text-slate-400 font-medium">ROAD PROJECT</p>
              </div>
            </div>

            <nav className="flex-1 space-y-2">
              <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" />
              <SidebarItem to="/map" icon={MapIcon} label="Interactive Map" />
              <SidebarItem to="/damage" icon={AlertTriangle} label="Report Damage" />
              <SidebarItem to="/engineer" icon={Settings} label="Infrastructure" engineerOnly={true} />
            </nav>

            <div className="mt-auto pt-6 border-t border-slate-100">
              <div className="flex items-center space-x-3 mb-6 px-2">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
                  <UserIcon size={20} />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-semibold text-slate-900 truncate">{auth.user?.name}</p>
                  <p className="text-xs text-slate-400 capitalize">{auth.user?.role.toLowerCase()}</p>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="flex items-center space-x-3 w-full p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors font-medium"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-4 lg:p-10 pt-20 lg:pt-10">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/map" element={<MapView />} />
            <Route path="/damage" element={<DamageReportView />} />
            <Route 
              path="/engineer" 
              element={
                auth.user?.role === UserRole.ENGINEER 
                  ? <EngineerPanel /> 
                  : <Navigate to="/" />
              } 
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
