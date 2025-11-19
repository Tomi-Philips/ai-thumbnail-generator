import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { updatePassword, updateProfile } from 'firebase/auth';
import ModernLayout from '../Layout/ModernLayout';
import { User, Mail, Lock, Save, AlertCircle, CheckCircle } from 'lucide-react';

const Profile = () => {
  const { currentUser, logout } = useAuth();
  const [displayName, setDisplayName] = useState(currentUser?.displayName || '');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      await updateProfile(currentUser, {
        displayName: displayName
      });
      setMessage('Profile updated successfully!');
    } catch (error) {
      setError('Failed to update profile: ' + error.message);
    }

    setLoading(false);
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    
    if (newPassword !== confirmPassword) {
      return setError('New passwords do not match');
    }

    if (newPassword.length < 6) {
      return setError('Password must be at least 6 characters');
    }

    setLoading(true);
    setError('');
    setMessage('');

    try {
      await updatePassword(currentUser, newPassword);
      setMessage('Password updated successfully!');
      setNewPassword('');
      setConfirmPassword('');
    // eslint-disable-next-line no-unused-vars
    } catch (_error) {
      setError('Failed to update password');
    }

    setLoading(false);
  };

  const handleLogout = async () => {
    try {
      await logout();
    // eslint-disable-next-line no-unused-vars
    } catch (_error) {
      setError('Failed to log out');
    }
  };

  return (
    <ModernLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-8 text-white">
          <div className="flex items-center">
            <div className="bg-white/20 p-3 rounded-xl mr-4">
              <User className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2">Profile & Settings</h1>
              <p className="text-blue-100 text-lg">
                Manage your account settings and preferences
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-sm rounded-2xl border border-gray-100">
          <div className="px-8 py-8">

            {/* Messages */}
            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md flex items-center">
                <AlertCircle className="h-5 w-5 mr-2" />
                {error}
              </div>
            )}

            {message && (
              <div className="mb-6 bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-md flex items-center">
                <CheckCircle className="h-5 w-5 mr-2" />
                {message}
              </div>
            )}

            <div className="space-y-8">
              {/* Account Information */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Account Information
                </h2>
                
                <form onSubmit={handleUpdateProfile} className="space-y-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                      Email Address
                    </label>
                    <div className="mt-1 relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="email"
                        id="email"
                        value={currentUser?.email || ''}
                        disabled
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500 cursor-not-allowed"
                      />
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                      Email cannot be changed
                    </p>
                  </div>

                  <div>
                    <label htmlFor="displayName" className="block text-sm font-medium text-gray-700">
                      Display Name
                    </label>
                    <input
                      type="text"
                      id="displayName"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter your display name"
                    />
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {loading ? 'Updating...' : 'Update Profile'}
                    </button>
                  </div>
                </form>
              </div>

              {/* Change Password */}
              <div className="border-t pt-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <Lock className="h-5 w-5 mr-2" />
                  Change Password
                </h2>
                
                <form onSubmit={handleUpdatePassword} className="space-y-4">
                  <div>
                    <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700">
                      New Password
                    </label>
                    <input
                      type="password"
                      id="newPassword"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter new password (min 6 characters)"
                    />
                  </div>

                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      id="confirmPassword"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Confirm new password"
                    />
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={loading || !newPassword || !confirmPassword}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
                    >
                      <Lock className="h-4 w-4 mr-2" />
                      {loading ? 'Updating...' : 'Update Password'}
                    </button>
                  </div>
                </form>
              </div>

              {/* Account Stats */}
              <div className="border-t pt-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Account Statistics
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">-</div>
                    <div className="text-sm text-gray-600">Total Thumbnails</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">-</div>
                    <div className="text-sm text-gray-600">This Month</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">
                      {currentUser?.metadata?.creationTime ? 
                        new Date(currentUser.metadata.creationTime).toLocaleDateString() : 
                        'N/A'
                      }
                    </div>
                    <div className="text-sm text-gray-600">Member Since</div>
                  </div>
                </div>
              </div>

              {/* API Configuration Help */}
              <div className="border-t pt-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  API Configuration
                </h2>
                
                <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                  <h3 className="text-sm font-medium text-blue-800 mb-2">
                    Setup Required APIs (Free)
                  </h3>
                  <div className="text-sm text-blue-700 space-y-2">
                    <p><strong>Firebase:</strong> Already configured for authentication and storage</p>
                    <p><strong>Hugging Face:</strong> Get free API token at huggingface.co/settings/tokens</p>
                    <p><strong>Pollinations AI:</strong> No API key needed - completely free</p>
                    <p><strong>Cloudinary:</strong> Sign up at cloudinary.com for free image storage</p>
                  </div>
                  <div className="mt-3">
                    <p className="text-xs text-blue-600">
                      Update your API keys in src/config/apis.js and src/config/firebase.js
                    </p>
                  </div>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="border-t pt-8">
                <h2 className="text-xl font-semibold text-red-600 mb-4">
                  Danger Zone
                </h2>
                
                <div className="bg-red-50 border border-red-200 rounded-md p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-sm font-medium text-red-800">
                        Sign Out
                      </h3>
                      <p className="text-sm text-red-600">
                        Sign out of your account on this device
                      </p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="px-4 py-2 border border-red-300 text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </ModernLayout>
  );
};

export default Profile;
