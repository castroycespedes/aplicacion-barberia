import { AlertCircle, CheckCircle, XCircle, Info } from 'lucide-react';
import { cn } from '../../lib/utils';

const alertVariants = {
  success: {
    container: 'border-green-200 bg-green-50 text-green-800',
    icon: CheckCircle,
    iconColor: 'text-green-600',
  },
  error: {
    container: 'border-red-200 bg-red-50 text-red-800',
    icon: XCircle,
    iconColor: 'text-red-600',
  },
  warning: {
    container: 'border-yellow-200 bg-yellow-50 text-yellow-800',
    icon: AlertCircle,
    iconColor: 'text-yellow-600',
  },
  info: {
    container: 'border-blue-200 bg-blue-50 text-blue-800',
    icon: Info,
    iconColor: 'text-blue-600',
  },
};

export const Alert = ({ 
  variant = 'info', 
  title, 
  message, 
  onClose, 
  className,
  ...props 
}) => {
  const variantConfig = alertVariants[variant];
  const Icon = variantConfig.icon;

  return (
    <div
      className={cn(
        'border rounded-lg p-4 flex items-start space-x-3',
        variantConfig.container,
        className
      )}
      {...props}
    >
      <Icon className={cn('h-5 w-5 mt-0.5', variantConfig.iconColor)} />
      <div className="flex-1">
        {title && (
          <h4 className="font-medium mb-1">{title}</h4>
        )}
        {message && (
          <p className="text-sm">{message}</p>
        )}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <XCircle className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

