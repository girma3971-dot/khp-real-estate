import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, Building2, PlusCircle, Settings, LogOut, Building, MessageSquare } from 'lucide-react';
import { cn } from '../../utils';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Manage Properties', path: '/admin/properties', icon: Building2 },
    { name: 'Add New Property', path: '/admin/properties/add', icon: PlusCircle },
    { name: 'Messages', path: '/admin/messages', icon: MessageSquare },
    { name: 'Settings', path: '/admin/dashboard', icon: Settings }, // Routing to dashboard safely
  ];

  // Breadcrumb mapping
  const getBreadcrumb = () => {
    if (location.pathname === '/admin/dashboard') return 'Overview';
    if (location.pathname === '/admin/properties') return 'Manage Properties';
    if (location.pathname === '/admin/messages') return 'Messages';
    if (location.pathname.startsWith('/admin/properties/add')) return 'Add Property';
    if (location.pathname.startsWith('/admin/properties/edit')) return 'Edit Property';
    return '';
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col hidden md:flex fixed inset-y-0 z-10">
        <div className="p-6">
          <Link to="/" className="flex w-full items-center justify-center group mb-8 bg-white/5 py-4 rounded-xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
            <img src="./logo.png" alt="KHP Property Management" className="h-24 w-auto object-contain drop-shadow-md" />
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {navItems.map(item => {
            const isActive = location.pathname === item.path || (item.path !== '/admin/dashboard' && location.pathname.startsWith(item.path) && item.path !== '#');
            return (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-[var(--color-accent)] text-white shadow-sm" 
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                )}
              >
                <item.icon className={cn("mr-3 flex-shrink-0 h-5 w-5", isActive ? "text-white" : "text-slate-400")} />
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 mt-auto">
          <button
            onClick={handleLogout}
            className="flex w-full items-center px-4 py-3 text-sm font-medium text-slate-300 rounded-lg hover:bg-slate-800 hover:text-white transition-colors"
          >
            <LogOut className="mr-3 h-5 w-5 text-slate-400" />
            Log Out
          </button>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <main className="flex-1 ml-0 md:ml-64 flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 z-10 sticky top-0">
          <div className="flex items-center">
            <span className="text-slate-500 text-sm font-medium hidden md:inline">Admin /&nbsp;</span>
            <span className="text-slate-900 text-sm font-bold">{getBreadcrumb()}</span>
          </div>
          <div className="flex items-center">
            <div className="hidden md:flex items-center gap-3">
              <span className="text-sm font-medium text-slate-700">{user?.email}</span>
              <div className="w-8 h-8 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-white font-bold uppercase text-xs">
                {user?.email[0]}
              </div>
            </div>
            {/* Mobile menu button could go here */}
          </div>
        </header>

        {/* Dynamic Outlet */}
        <div className="p-6 md:p-8 flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
