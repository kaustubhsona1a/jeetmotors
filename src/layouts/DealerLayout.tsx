import { Outlet, Link, useNavigate } from 'react-router-dom';
import { LogOut, Car, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function DealerLayout() {
  const { logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/dealer-login');
    } catch(err) {
      console.error(err);
    }
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center text-[#111827] font-sans">
        <Car className="w-12 h-12 text-[#DC2626] mb-4" />
        <h1 className="text-xl font-sans text-[#111827] tracking-widest uppercase mb-4">Unauthorized Access</h1>
        <p className="text-[#6B7280] mb-8 max-w-sm text-center">You must be logged in as an administrator to view this portal.</p>
        <Link to="/dealer-login" className="bg-[#DC2626] text-white px-8 py-3 uppercase tracking-widest text-xs font-bold hover:bg-[#B91C1C] transition-colors rounded-xl">
          Return to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#111827] flex">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-[#E5E7EB] flex flex-col">
        <div className="p-6 border-b border-[#E5E7EB]">
          <Link to="/" className="flex flex-col items-start group">
            <span className="font-serif text-2xl tracking-wider text-[#111827] font-bold leading-none uppercase">JEET MOTORS</span>
            <span className="font-sans text-[0.65rem] tracking-[0.35em] text-[#DC2626] font-medium leading-tight uppercase font-mono">VASHI</span>
          </Link>
          <div className="mt-4 text-[10px] tracking-widest uppercase text-[#6B7280]">Dealer Portal</div>
        </div>
        
        <nav className="flex-1 py-8 px-4 space-y-2">
          <Link to="/dealer" className="flex items-center px-4 py-3 text-[#4B5563] hover:bg-[#F8FAFC] hover:text-[#111827] transition-colors rounded-lg group">
            <LayoutDashboard className="w-4 h-4 mr-3 text-[#6B7280] group-hover:text-[#DC2626]" />
            <span className="text-xs uppercase tracking-widest font-semibold">Dashboard</span>
          </Link>
          <Link to="/dealer/inventory" className="flex items-center px-4 py-3 text-[#4B5563] hover:bg-[#F8FAFC] hover:text-[#111827] transition-colors rounded-lg group">
            <Car className="w-4 h-4 mr-3 text-[#6B7280] group-hover:text-[#DC2626]" />
            <span className="text-xs uppercase tracking-widest font-semibold">Manage Inventory</span>
          </Link>
        </nav>
        
        <div className="p-4 border-t border-[#E5E7EB]">
          <button onClick={handleLogout} className="flex items-center w-full px-4 py-3 text-[#6B7280] hover:bg-red-500/10 hover:text-red-600 transition-colors rounded-lg group">
            <LogOut className="w-4 h-4 mr-3 text-[#6B7280] group-hover:text-red-600" />
            <span className="text-xs uppercase tracking-widest font-semibold">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[#F8FAFC] p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
