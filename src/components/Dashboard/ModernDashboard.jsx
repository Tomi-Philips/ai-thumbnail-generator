import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../../config/firebase';
import ModernLayout from '../Layout/ModernLayout';
import {
  TrendingUp,
  Calendar,
  Sparkles,
  Star,
  ArrowRight,
  Play,
  Image,
  Zap,
  Target,
  Award,
  Users,
  Eye,
  Download,
  Heart
} from 'lucide-react';

const ModernDashboard = () => {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState({
    totalThumbnails: 0,
    thisMonth: 0,
    aiGenerated: 0,
    avgRating: 4.8
  });
  const [recentThumbnails, setRecentThumbnails] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load real data from Firebase
  useEffect(() => {
    if (!currentUser) return;

    const thumbnailsRef = collection(db, 'thumbnails');
    const q = query(
      thumbnailsRef,
      where('userId', '==', currentUser.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const thumbnailsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate?.() || new Date()
      }));

      // Calculate stats
      const now = new Date();
      const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);

      const totalThumbnails = thumbnailsData.length;
      const thisMonthCount = thumbnailsData.filter(t => t.createdAt >= thisMonth).length;
      const aiGeneratedCount = thumbnailsData.filter(t => t.aiGenerated).length;

      setStats({
        totalThumbnails,
        thisMonth: thisMonthCount,
        aiGenerated: aiGeneratedCount,
        avgRating: 4.8 // Keep static for now
      });

      // Get recent thumbnails for activity
      const recent = thumbnailsData
        .sort((a, b) => b.createdAt - a.createdAt)
        .slice(0, 3)
        .map(t => ({
          type: t.aiGenerated ? 'generated' : 'created',
          title: t.title || 'Untitled Thumbnail',
          time: getTimeAgo(t.createdAt),
          views: t.views || 0,
          likes: t.likes || 0
        }));

      setRecentThumbnails(recent);
      setLoading(false);
    }, (error) => {
      console.error('Error loading dashboard data:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  const getTimeAgo = (date) => {
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays === 1) return '1 day ago';
    return `${diffInDays} days ago`;
  };

  const quickActions = [
    {
      title: 'Gaming Content',
      description: 'Upload a game screenshot → Add "EPIC WIN!" text → Done!',
      icon: Play,
      color: 'from-red-500 to-pink-500',
      action: '/upload?template=gaming'
    },
    {
      title: 'Tutorial Videos',
      description: 'Skip upload → Type "How to Code" → AI generates background!',
      icon: Target,
      color: 'from-blue-500 to-cyan-500',
      action: '/upload?template=tutorial'
    },
    {
      title: 'Product Reviews',
      description: 'Upload product photo → Add "REVIEW" text → Perfect!',
      icon: Award,
      color: 'from-green-500 to-emerald-500',
      action: '/upload?template=review'
    }
  ];

  // Use dynamic recent activity or fallback to helpful message
  const recentActivity = recentThumbnails.length > 0 ? recentThumbnails : [
    {
      type: 'created',
      title: 'Create your first thumbnail!',
      time: 'Get started now',
      views: 0,
      likes: 0,
      isPlaceholder: true
    }
  ];

  const tips = [
    {
      icon: Sparkles,
      title: 'Pro Tip',
      description: 'You can skip image upload and create thumbnails with just text and AI-generated backgrounds!'
    },
    {
      icon: Zap,
      title: 'Quick Start',
      description: 'Try our ready examples below - just copy the text and create amazing thumbnails in seconds!'
    }
  ];

  if (loading) {
    return (
      <ModernLayout>
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your dashboard...</p>
          </div>
        </div>
      </ModernLayout>
    );
  }

  return (
    <ModernLayout>
      <div className="space-y-8">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-8 text-white shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="mb-6 lg:mb-0">
              <h1 className="text-4xl lg:text-5xl font-bold mb-3">
                Welcome back, {currentUser?.email?.split('@')[0] || 'Creator'}! 👋
              </h1>
              <p className="text-blue-100 text-xl">
                Let's create something amazing today
              </p>
            </div>
            <div className="flex lg:block">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                <div className="text-center">
                  <div className="text-4xl font-bold mb-1">{stats.totalThumbnails}</div>
                  <div className="text-blue-100 text-sm font-medium">Total Created</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">Total Thumbnails</p>
                <p className="text-3xl font-bold text-gray-900 mb-2">{stats.totalThumbnails}</p>
                <p className="text-sm text-green-600 flex items-center">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  +12% from last month
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-xl shadow-lg">
                <Image className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">This Month</p>
                <p className="text-3xl font-bold text-gray-900 mb-2">{stats.thisMonth}</p>
                <p className="text-sm text-gray-500 flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  0 this week
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 p-4 rounded-xl shadow-lg">
                <Calendar className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">AI Generated</p>
                <p className="text-3xl font-bold text-gray-900 mb-2">{stats.aiGenerated}</p>
                <p className="text-sm text-purple-600 flex items-center">
                  <Sparkles className="h-4 w-4 mr-1" />
                  70% AI powered
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-4 rounded-xl shadow-lg">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">Avg. Rating</p>
                <p className="text-3xl font-bold text-gray-900 mb-2">{stats.avgRating}</p>
                <p className="text-sm text-yellow-600 flex items-center">
                  <Star className="h-4 w-4 mr-1 fill-current" />
                  Excellent quality
                </p>
              </div>
              <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-4 rounded-xl shadow-lg">
                <Star className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div className="mb-4 lg:mb-0">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">🚀 Quick Start</h2>
              <p className="text-gray-600 text-lg">Choose a template and create your thumbnail in minutes</p>
            </div>
            <Link
              to="/test-examples"
              className="inline-flex items-center px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors"
            >
              View All Examples
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.action}
                className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 border border-gray-200 hover:border-gray-300 hover:-translate-y-1"
              >
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${action.color} mb-6 shadow-lg`}>
                  <action.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{action.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{action.description}</p>
                <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700">
                  Get Started
                  <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Tips & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Tips */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">💡 Pro Tips</h3>
            <div className="space-y-6">
              {tips.map((tip, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-xl shadow-lg">
                    <tip.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{tip.title}</h4>
                    <p className="text-gray-600 leading-relaxed">{tip.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">📈 Recent Activity</h3>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-xl ${
                      activity.type === 'created' ? 'bg-blue-100' :
                      activity.type === 'generated' ? 'bg-purple-100' : 'bg-green-100'
                    }`}>
                      {activity.type === 'created' && <Image className="h-5 w-5 text-blue-600" />}
                      {activity.type === 'generated' && <Sparkles className="h-5 w-5 text-purple-600" />}
                      {activity.type === 'downloaded' && <Download className="h-5 w-5 text-green-600" />}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                  {!activity.isPlaceholder && (
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center bg-white px-3 py-1 rounded-lg">
                        <Eye className="h-4 w-4 mr-1" />
                        {activity.views}
                      </div>
                      <div className="flex items-center bg-white px-3 py-1 rounded-lg">
                        <Heart className="h-4 w-4 mr-1" />
                        {activity.likes}
                      </div>
                    </div>
                  )}
                  {activity.isPlaceholder && (
                    <Link
                      to="/upload"
                      className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      <ArrowRight className="h-4 w-4 mr-1" />
                      Start Creating
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ModernLayout>
  );
};

export default ModernDashboard;
