import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import Header from './Header';
import { ToastContainer } from '../ui/Toast';

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex h-screen overflow-hidden bg-dark-900">
      {/* Sidebar - desktop only */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto pb-20 lg:pb-0">
          {children}
        </main>
      </div>

      {/* Bottom nav - mobile only */}
      <BottomNav />

      {/* Toast notifications */}
      <ToastContainer />
    </div>
  );
};

export default DashboardLayout;
