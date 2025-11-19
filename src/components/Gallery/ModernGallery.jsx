import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../../config/firebase';
import ModernLayout from '../Layout/ModernLayout';
import {
  Search,
  Filter,
  Grid3X3,
  List,
  Download,
  Edit,
  Trash2,
  Eye,
  Heart,
  Calendar,
  Sparkles,
  Plus,
  Image as ImageIcon
} from 'lucide-react';

const ModernGallery = () => {
  const { currentUser } = useAuth();
  const [thumbnails, setThumbnails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [filterBy, setFilterBy] = useState('all');

  // Load real thumbnails from Firebase
  useEffect(() => {
    if (!currentUser) return;

    const thumbnailsRef = collection(db, 'thumbnails');
    const q = query(
      thumbnailsRef,
      where('userId', '==', currentUser.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const thumbnailsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate?.() || new Date()
      }));
      setThumbnails(thumbnailsData);
      setLoading(false);
    }, (error) => {
      console.error('Error loading thumbnails:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  // Show mock data only if no real thumbnails exist
  const displayThumbnails = thumbnails.length > 0 ? thumbnails : [
    {
      id: 'mock-1',
      title: 'Create your first thumbnail!',
      createdAt: new Date(),
      views: 0,
      likes: 0,
      type: 'example',
      imageUrl: '/api/placeholder/400/225',
      aiGenerated: false,
      isMock: true
    }
  ];

  const filteredThumbnails = displayThumbnails.filter(thumbnail => {
    const matchesSearch = thumbnail.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterBy === 'all' || thumbnail.type === filterBy;
    return matchesSearch && matchesFilter;
  });

  const sortedThumbnails = [...filteredThumbnails].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.createdAt) - new Date(a.createdAt);
      case 'oldest':
        return new Date(a.createdAt) - new Date(b.createdAt);
      case 'views':
        return (b.views || 0) - (a.views || 0);
      case 'likes':
        return (b.likes || 0) - (a.likes || 0);
      default:
        return 0;
    }
  });

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this thumbnail?')) {
      try {
        // Import deleteDoc and doc from firebase/firestore
        const { deleteDoc, doc } = await import('firebase/firestore');
        await deleteDoc(doc(db, 'thumbnails', id));
      } catch (error) {
        console.error('Error deleting thumbnail:', error);
        alert('Failed to delete thumbnail. Please try again.');
      }
    }
  };

  const ThumbnailCard = ({ thumbnail }) => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group">
      <div className="relative">
        <div className="aspect-video bg-gray-100 flex items-center justify-center overflow-hidden">
          {thumbnail.imageUrl ? (
            <img
              src={thumbnail.imageUrl}
              alt={thumbnail.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
          ) : null}
          <div className="w-full h-full flex items-center justify-center" style={{ display: thumbnail.imageUrl ? 'none' : 'flex' }}>
            <ImageIcon className="h-12 w-12 text-gray-400" />
          </div>
        </div>
        {thumbnail.aiGenerated && (
          <div className="absolute top-2 left-2 bg-purple-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
            <Sparkles className="h-3 w-3 mr-1" />
            AI
          </div>
        )}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="flex space-x-2">
            <button className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors">
              <Eye className="h-4 w-4" />
            </button>
            <button className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors">
              <Edit className="h-4 w-4" />
            </button>
            <button className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors">
              <Download className="h-4 w-4" />
            </button>
            <button 
              onClick={() => handleDelete(thumbnail.id)}
              className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">{thumbnail.title}</h3>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Eye className="h-4 w-4 mr-1" />
              {thumbnail.views}
            </div>
            <div className="flex items-center">
              <Heart className="h-4 w-4 mr-1" />
              {thumbnail.likes}
            </div>
          </div>
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-1" />
            {new Date(thumbnail.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );

  const ThumbnailListItem = ({ thumbnail }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-all duration-300">
      <div className="flex items-center space-x-4">
        <div className="w-24 h-14 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
          <ImageIcon className="h-6 w-6 text-gray-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="font-semibold text-gray-900 truncate">{thumbnail.title}</h3>
            {thumbnail.aiGenerated && (
              <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-medium flex items-center">
                <Sparkles className="h-3 w-3 mr-1" />
                AI
              </span>
            )}
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center">
              <Eye className="h-4 w-4 mr-1" />
              {thumbnail.views}
            </div>
            <div className="flex items-center">
              <Heart className="h-4 w-4 mr-1" />
              {thumbnail.likes}
            </div>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              {new Date(thumbnail.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <Eye className="h-4 w-4" />
          </button>
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <Edit className="h-4 w-4" />
          </button>
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <Download className="h-4 w-4" />
          </button>
          <button 
            onClick={() => handleDelete(thumbnail.id)}
            className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <ModernLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Gallery</h1>
            <p className="text-gray-600">Manage and organize your created thumbnails</p>
          </div>
          <Link
            to="/upload"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create New
          </Link>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search thumbnails..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full sm:w-80 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Types</option>
                <option value="gaming">Gaming</option>
                <option value="tutorial">Tutorial</option>
                <option value="review">Review</option>
              </select>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="views">Most Views</option>
                <option value="likes">Most Likes</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-blue-100 text-blue-600' 
                    : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Grid3X3 className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-blue-100 text-blue-600' 
                    : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                }`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your thumbnails...</p>
          </div>
        ) : sortedThumbnails.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
            <div className="bg-gray-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <ImageIcon className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No thumbnails yet</h3>
            <p className="text-gray-600 mb-6">Get started by creating your first thumbnail</p>
            <Link
              to="/upload"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
            >
              <Plus className="h-5 w-5 mr-2" />
              Create Thumbnail
            </Link>
          </div>
        ) : (
          <div className={
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'space-y-4'
          }>
            {sortedThumbnails.map((thumbnail) => 
              viewMode === 'grid' 
                ? <ThumbnailCard key={thumbnail.id} thumbnail={thumbnail} />
                : <ThumbnailListItem key={thumbnail.id} thumbnail={thumbnail} />
            )}
          </div>
        )}
      </div>
    </ModernLayout>
  );
};

export default ModernGallery;
