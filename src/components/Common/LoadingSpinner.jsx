import React from 'react';
import { Loader2, Sparkles } from 'lucide-react';

const LoadingSpinner = ({
  size = 'md',
  text = 'Loading...',
  fullScreen = false,
  variant = 'default'
}) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16'
  };

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  };

  const LoadingContent = () => (
    <div className="flex flex-col items-center justify-center space-y-4">
      {variant === 'sparkles' ? (
        <div className="relative">
          <Sparkles className={`${sizeClasses[size]} text-blue-600 animate-pulse`} />
          <div className="absolute inset-0 animate-spin">
            <Loader2 className={`${sizeClasses[size]} text-purple-600`} />
          </div>
        </div>
      ) : (
        <Loader2 className={`${sizeClasses[size]} text-blue-600 animate-spin`} />
      )}

      {text && (
        <p className={`text-gray-600 font-medium ${textSizeClasses[size]} animate-pulse`}>
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white bg-opacity-90 backdrop-blur-sm z-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
          <LoadingContent />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12">
      <LoadingContent />
    </div>
  );
};

// Page Loading Component
export const PageLoader = ({ text = 'Loading page...' }) => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
    <div className="text-center">
      <div className="relative mb-6">
        <div className="absolute inset-0 animate-ping">
          <div className="h-16 w-16 bg-blue-400 rounded-full opacity-20"></div>
        </div>
        <div className="relative">
          <Loader2 className="h-16 w-16 text-blue-600 animate-spin mx-auto" />
        </div>
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Thumbnail Generator</h2>
      <p className="text-gray-600 animate-pulse">{text}</p>
    </div>
  </div>
);

// Component Loading (for sections within pages)
export const ComponentLoader = ({ text = 'Loading...', className = '' }) => (
  <div className={`flex items-center justify-center py-8 ${className}`}>
    <div className="text-center">
      <Loader2 className="h-8 w-8 text-blue-600 animate-spin mx-auto mb-3" />
      <p className="text-gray-600 text-sm">{text}</p>
    </div>
  </div>
);

export default LoadingSpinner;
