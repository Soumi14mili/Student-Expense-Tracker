import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const TOAST_ICONS = {
  success: <CheckCircle className="w-5 h-5 text-accent-400" />,
  error: <XCircle className="w-5 h-5 text-danger-400" />,
  warning: <AlertTriangle className="w-5 h-5 text-warning-400" />,
  info: <Info className="w-5 h-5 text-primary-400" />,
};

const TOAST_STYLES = {
  success: 'border-accent-500/40 bg-accent-500/10',
  error: 'border-danger-500/40 bg-danger-500/10',
  warning: 'border-warning-500/40 bg-warning-500/10',
  info: 'border-primary-500/40 bg-primary-500/10',
};

const Toast = ({ id, message, type }) => {
  const { removeToast } = useToast();

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-md shadow-lg min-w-72 max-w-sm toast-enter ${TOAST_STYLES[type]} bg-dark-800`}
    >
      <div className="flex-shrink-0">{TOAST_ICONS[type]}</div>
      <p className="text-sm font-medium text-white flex-1">{message}</p>
      <button
        onClick={() => removeToast(id)}
        className="flex-shrink-0 text-gray-400 hover:text-white transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export const ToastContainer = () => {
  const { toasts } = useToast();

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} />
      ))}
    </div>
  );
};

export default Toast;
