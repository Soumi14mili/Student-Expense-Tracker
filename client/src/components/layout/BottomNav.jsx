import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, PlusCircle, BarChart3, User } from 'lucide-react';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Home' },
  { to: '/transactions', icon: Receipt, label: 'Txns' },
  { to: '/add-expense', icon: PlusCircle, label: 'Add', special: true },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/profile', icon: User, label: 'Profile' },
];

const BottomNav = () => {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-dark-800/90 backdrop-blur-md border-t border-white/5 px-2 py-2 safe-area-pb">
      <div className="flex items-center justify-around">
        {navItems.map(({ to, icon: Icon, label, special }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `bottom-nav-item px-3 py-1 ${isActive ? 'active' : ''}`
            }
          >
            {({ isActive }) => (
              <>
                {special ? (
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shadow-glow-primary -mt-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                ) : (
                  <>
                    <div className={`p-1.5 rounded-xl transition-all ${isActive ? 'bg-primary-500/20' : ''}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium">{label}</span>
                  </>
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
