import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import LandingPage from './components/Landing/LandingPage';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import ModernDashboard from './components/Dashboard/ModernDashboard';
import ModernUpload from './components/Upload/ModernUpload';
import ModernEditor from './components/Editor/ModernEditor';
import ModernGallery from './components/Gallery/ModernGallery';
import Profile from './components/Profile/Profile';
import AITools from './components/AITools/AITools';
import Templates from './components/Templates/Templates';
import Settings from './components/Settings/Settings';
import TestExamples from './components/TestContent/TestExamples';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected Routes */}
            <Route path="/app" element={
              <ProtectedRoute>
                <Navigate to="/dashboard" replace />
              </ProtectedRoute>
            } />

            <Route path="/dashboard" element={
              <ProtectedRoute>
                <ModernDashboard />
              </ProtectedRoute>
            } />

            <Route path="/upload" element={
              <ProtectedRoute>
                <ModernUpload />
              </ProtectedRoute>
            } />

            <Route path="/editor" element={
              <ProtectedRoute>
                <ModernEditor />
              </ProtectedRoute>
            } />

            <Route path="/editor/:id" element={
              <ProtectedRoute>
                <ModernEditor />
              </ProtectedRoute>
            } />

            <Route path="/gallery" element={
              <ProtectedRoute>
                <ModernGallery />
              </ProtectedRoute>
            } />

            <Route path="/profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />

            <Route path="/test-examples" element={<TestExamples />} />

            {/* Additional feature routes */}
            <Route path="/ai-tools" element={
              <ProtectedRoute>
                <AITools />
              </ProtectedRoute>
            } />

            <Route path="/templates" element={
              <ProtectedRoute>
                <Templates />
              </ProtectedRoute>
            } />

            <Route path="/settings" element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            } />

            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
