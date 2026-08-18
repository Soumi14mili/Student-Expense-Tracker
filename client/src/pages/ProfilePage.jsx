import { useState } from 'react';
import { User, Mail, Lock, Palette, Globe, Trash2, LogOut, Camera, GraduationCap, DollarSign } from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card, { CardHeader, CardTitle } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { authService } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';
import { CURRENCIES } from '../utils/constants';

const ProfilePage = () => {
  const { user, updateUser, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const { success, error } = useToast();
  const navigate = useNavigate();

  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    college: user?.college || '',
    monthlyBudget: user?.monthlyBudget || 0,
    currency: user?.currency || 'INR',
    currencySymbol: user?.currencySymbol || '₹',
  });
  const [profileLoading, setProfileLoading] = useState(false);

  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordErrors, setPasswordErrors] = useState({});

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    try {
      const selectedCurrency = CURRENCIES.find((c) => c.code === profileForm.currency);
      const payload = {
        ...profileForm,
        currencySymbol: selectedCurrency?.symbol || '₹',
        theme,
      };
      const res = await authService.updateProfile(payload);
      updateUser(res.data.user);
      success('Profile updated successfully!');
    } catch (err) {
      error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!passwordForm.currentPassword) newErrors.currentPassword = 'Enter current password';
    if (!passwordForm.newPassword || passwordForm.newPassword.length < 6) newErrors.newPassword = 'Min 6 characters';
    if (passwordForm.newPassword !== passwordForm.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    setPasswordErrors(newErrors);
    if (Object.keys(newErrors).length) return;

    setPasswordLoading(true);
    try {
      await authService.changePassword({ currentPassword: passwordForm.currentPassword, newPassword: passwordForm.newPassword });
      success('Password changed successfully!');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    setDeleteLoading(true);
    try {
      await authService.deleteAccount();
      logout();
      navigate('/');
      success('Account deleted');
    } catch {
      error('Failed to delete account');
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    success('Logged out successfully');
  };

  return (
    <DashboardLayout>
      <div className="page-container max-w-3xl mx-auto space-y-6">
        {/* Profile Card */}
        <Card>
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                {user?.name?.charAt(0)?.toUpperCase() || 'S'}
              </div>
            </div>
          </CardHeader>

          <form onSubmit={handleProfileSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Full Name" value={profileForm.name} onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))} icon={<User className="w-4 h-4" />} />
              <Input label="Email Address" type="email" value={profileForm.email} onChange={(e) => setProfileForm((p) => ({ ...p, email: e.target.value }))} icon={<Mail className="w-4 h-4" />} />
              <Input label="College / Institute" value={profileForm.college} onChange={(e) => setProfileForm((p) => ({ ...p, college: e.target.value }))} icon={<GraduationCap className="w-4 h-4" />} placeholder="Your college name" />
              <Input label="Monthly Budget" type="number" min="0" value={profileForm.monthlyBudget} onChange={(e) => setProfileForm((p) => ({ ...p, monthlyBudget: e.target.value }))} icon={<DollarSign className="w-4 h-4" />} />
            </div>

            <Select label="Currency" value={profileForm.currency} onChange={(e) => setProfileForm((p) => ({ ...p, currency: e.target.value }))}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code} className="bg-dark-800">{c.symbol} {c.name} ({c.code})</option>)}
            </Select>

            {/* Theme */}
            <div className="space-y-1.5">
              <label className="input-label">Theme</label>
              <div className="flex gap-3">
                {['dark', 'light'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTheme(t)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border font-medium text-sm transition-all ${
                      theme === t
                        ? 'bg-primary-500/15 border-primary-500/40 text-primary-400'
                        : 'border-white/10 text-gray-400 hover:border-white/20'
                    }`}
                  >
                    <Palette className="w-4 h-4" />
                    {t.charAt(0).toUpperCase() + t.slice(1)} Mode
                  </button>
                ))}
              </div>
            </div>

            <Button type="submit" variant="primary" loading={profileLoading}>Save Changes</Button>
          </form>
        </Card>

        {/* Password Card */}
        <Card>
          <CardHeader><CardTitle>Change Password</CardTitle></CardHeader>
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <Input label="Current Password" type="password" value={passwordForm.currentPassword} onChange={(e) => setPasswordForm((p) => ({ ...p, currentPassword: e.target.value }))} error={passwordErrors.currentPassword} icon={<Lock className="w-4 h-4" />} />
            <Input label="New Password" type="password" value={passwordForm.newPassword} onChange={(e) => setPasswordForm((p) => ({ ...p, newPassword: e.target.value }))} error={passwordErrors.newPassword} icon={<Lock className="w-4 h-4" />} hint="Minimum 6 characters" />
            <Input label="Confirm New Password" type="password" value={passwordForm.confirmPassword} onChange={(e) => setPasswordForm((p) => ({ ...p, confirmPassword: e.target.value }))} error={passwordErrors.confirmPassword} icon={<Lock className="w-4 h-4" />} />
            <Button type="submit" variant="secondary" loading={passwordLoading}>Change Password</Button>
          </form>
        </Card>

        {/* Danger Zone */}
        <Card className="border-danger-500/20">
          <CardHeader><CardTitle>Account Actions</CardTitle></CardHeader>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="ghost" icon={<LogOut className="w-4 h-4" />} onClick={handleLogout} className="text-gray-400 border border-white/10">
              Logout
            </Button>
            <Button variant="danger" icon={<Trash2 className="w-4 h-4" />} onClick={() => setDeleteOpen(true)} className="sm:ml-auto">
              Delete Account
            </Button>
          </div>
        </Card>

        <ConfirmDialog
          isOpen={deleteOpen}
          onClose={() => setDeleteOpen(false)}
          onConfirm={handleDeleteAccount}
          title="Delete Account"
          message="This will permanently delete your account, all transactions, and budgets. This action cannot be undone."
          confirmText="Yes, Delete Everything"
          loading={deleteLoading}
        />
      </div>
    </DashboardLayout>
  );
};

export default ProfilePage;
