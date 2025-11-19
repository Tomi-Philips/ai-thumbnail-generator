import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ModernLayout from '../Layout/ModernLayout';
import { PageLoader } from '../Common/LoadingSpinner';
import {
  Layout,
  Play,
  BookOpen,
  Star,
  Gamepad2,
  Music,
  Camera,
  Code,
  Utensils,
  Dumbbell,
  Search,
  Filter,
  Crown,
  Zap,
  Eye,
  Heart
} from 'lucide-react';

const Templates = () => {
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    // Simulate loading templates
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const categories = [
    { id: 'all', name: 'All Templates', icon: Layout },
    { id: 'gaming', name: 'Gaming', icon: Gamepad2 },
    { id: 'tutorial', name: 'Tutorial', icon: BookOpen },
    { id: 'music', name: 'Music', icon: Music },
    { id: 'tech', name: 'Tech', icon: Code },
    { id: 'lifestyle', name: 'Lifestyle', icon: Camera },
    { id: 'food', name: 'Food', icon: Utensils },
    { id: 'fitness', name: 'Fitness', icon: Dumbbell }
  ];

  const templates = [
    {
      id: 1,
      title: 'Epic Gaming Victory',
      category: 'gaming',
      description: 'Perfect for gaming highlights and epic moments',
      thumbnail: '/api/placeholder/400/225',
      isPro: false,
      views: 15420,
      likes: 892,
      textElements: [
        { text: 'EPIC WIN!', fontSize: 64, color: '#FFD700', fontWeight: 'bold' }
      ]
    },
    {
      id: 2,
      title: 'Clean Tutorial Style',
      category: 'tutorial',
      description: 'Professional look for educational content',
      thumbnail: '/api/placeholder/400/225',
      isPro: true,
      views: 8930,
      likes: 445,
      textElements: [
        { text: 'HOW TO', fontSize: 48, color: '#2563EB', fontWeight: 'bold' }
      ]
    },
    {
      id: 3,
      title: 'Music Visualizer',
      category: 'music',
      description: 'Dynamic design for music and audio content',
      thumbnail: '/api/placeholder/400/225',
      isPro: true,
      views: 12100,
      likes: 678,
      textElements: [
        { text: 'NEW TRACK', fontSize: 52, color: '#EC4899', fontWeight: 'bold' }
      ]
    },
    {
      id: 4,
      title: 'Tech Review',
      category: 'tech',
      description: 'Modern style for product reviews and tech content',
      thumbnail: '/api/placeholder/400/225',
      isPro: false,
      views: 9876,
      likes: 523,
      textElements: [
        { text: 'REVIEW', fontSize: 56, color: '#059669', fontWeight: 'bold' }
      ]
    },
    {
      id: 5,
      title: 'Lifestyle Vlog',
      category: 'lifestyle',
      description: 'Trendy design for lifestyle and vlog content',
      thumbnail: '/api/placeholder/400/225',
      isPro: false,
      views: 7654,
      likes: 389,
      textElements: [
        { text: 'MY LIFE', fontSize: 48, color: '#F59E0B', fontWeight: 'bold' }
      ]
    },
    {
      id: 6,
      title: 'Food Recipe',
      category: 'food',
      description: 'Appetizing design for cooking and food content',
      thumbnail: '/api/placeholder/400/225',
      isPro: true,
      views: 11200,
      likes: 756,
      textElements: [
        { text: 'RECIPE', fontSize: 50, color: '#DC2626', fontWeight: 'bold' }
      ]
    }
  ];

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleUseTemplate = (template) => {
    // Store template data in sessionStorage for the editor
    sessionStorage.setItem('templateData', JSON.stringify({
      title: template.title,
      textElements: template.textElements,
      category: template.category
    }));
  };

  if (loading) {
    return <PageLoader text="Loading Templates..." />;
  }

  return (
    <ModernLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-8 text-white">
          <div className="flex items-center mb-4">
            <div className="bg-white/20 p-3 rounded-xl mr-4">
              <Layout className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2">Templates</h1>
              <p className="text-indigo-100 text-lg">
                Professional templates to jumpstart your creativity
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="flex items-center">
                <Zap className="h-5 w-5 mr-2" />
                <span className="font-medium">50+ Templates</span>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="flex items-center">
                <Crown className="h-5 w-5 mr-2" />
                <span className="font-medium">Pro Designs</span>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="flex items-center">
                <Star className="h-5 w-5 mr-2" />
                <span className="font-medium">One-Click Use</span>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-3">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center px-4 py-2 rounded-xl transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <category.icon className="h-4 w-4 mr-2" />
              {category.name}
            </button>
          ))}
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map(template => (
            <div key={template.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group">
              <div className="relative">
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <Layout className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500 text-sm">Template Preview</p>
                  </div>
                </div>
                {template.isPro && (
                  <div className="absolute top-3 left-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                    <Crown className="h-3 w-3 mr-1" />
                    PRO
                  </div>
                )}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Link
                    to="/editor"
                    onClick={() => handleUseTemplate(template)}
                    className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                  >
                    Use Template
                  </Link>
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-bold text-gray-900 mb-2">{template.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{template.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center">
                      <Eye className="h-4 w-4 mr-1" />
                      {template.views.toLocaleString()}
                    </div>
                    <div className="flex items-center">
                      <Heart className="h-4 w-4 mr-1" />
                      {template.likes}
                    </div>
                  </div>
                  <span className="capitalize bg-gray-100 px-2 py-1 rounded-full text-xs">
                    {template.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <Layout className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No templates found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </ModernLayout>
  );
};

export default Templates;
