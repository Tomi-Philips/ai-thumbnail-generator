import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ModernLayout from '../Layout/ModernLayout';
import { PageLoader } from '../Common/LoadingSpinner';
import {
  Upload,
  Image,
  Sparkles,
  ArrowRight,
  X,
  FileImage,
  Lightbulb,
  Zap,
  Copy,
  Check
} from 'lucide-react';

const ModernUpload = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: null
  });
  const [dragActive, setDragActive] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [copied, setCopied] = useState(null);

  useEffect(() => {
    // Simulate loading templates and setup
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const quickExamples = [
    {
      category: 'Gaming',
      title: 'EPIC WIN! Clutch Moment',
      description: 'Intense gaming moment with victory celebration, bright colors, action-packed scene with gaming setup and RGB lighting'
    },
    {
      category: 'Tutorial',
      title: 'How to Code Like a Pro',
      description: 'Professional coding tutorial setup with multiple monitors, clean workspace, modern programming environment'
    },
    {
      category: 'Review',
      title: 'HONEST REVIEW - Worth It?',
      description: 'Product review setup with clean background, professional lighting, product showcase with rating elements'
    }
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFile = (file) => {
    if (file && file.type.startsWith('image/')) {
      setFormData(prev => ({ ...prev, image: file }));
      
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setFormData(prev => ({ ...prev, image: null }));
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const copyExample = (example) => {
    setFormData(prev => ({
      ...prev,
      title: example.title,
      description: example.description
    }));
    setCopied(example.category);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    // Store form data in sessionStorage for the editor
    sessionStorage.setItem('thumbnailData', JSON.stringify({
      title: formData.title,
      description: formData.description,
      image: imagePreview
    }));

    navigate('/editor');
  };

  const canProceed = formData.title.trim().length > 0;

  if (loading) {
    return <PageLoader text="Setting up your workspace..." />;
  }

  return (
    <ModernLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl mb-6 shadow-2xl">
            <Sparkles className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Create Your Perfect Thumbnail
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Upload an image or start from scratch with AI-powered backgrounds.
            Professional thumbnails in minutes, not hours.
          </p>
        </div>

        {/* How it Works */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-200">
          <div className="flex items-center mb-4">
            <Lightbulb className="h-6 w-6 text-blue-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">How to Create Your Thumbnail</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-4 border border-blue-100">
              <div className="flex items-center mb-2">
                <Image className="h-5 w-5 text-blue-600 mr-2" />
                <h3 className="font-medium text-gray-900">Option 1: Start with an Image</h3>
              </div>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Upload a screenshot from your video</li>
                <li>• Use a product photo for reviews</li>
                <li>• Add a personal photo for vlogs</li>
                <li>• Our AI will analyze and suggest text</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-xl p-4 border border-purple-100">
              <div className="flex items-center mb-2">
                <Sparkles className="h-5 w-5 text-purple-600 mr-2" />
                <h3 className="font-medium text-gray-900">Option 2: Start from Scratch</h3>
              </div>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Skip image upload (leave empty)</li>
                <li>• Add your title and description</li>
                <li>• Let AI generate backgrounds</li>
                <li>• Perfect for text-based content</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="flex items-center">
              <Zap className="h-4 w-4 text-yellow-600 mr-2" />
              <p className="text-sm text-yellow-800">
                <strong>Pro Tip:</strong> You can always skip the image upload and create thumbnails with just text and AI-generated backgrounds!
              </p>
            </div>
          </div>
        </div>

        {/* Quick Examples */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">🚀 Quick Examples - Try These!</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quickExamples.map((example, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-4 hover:border-blue-300 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                    {example.category}
                  </span>
                  <button
                    onClick={() => copyExample(example)}
                    className="p-1 hover:bg-gray-100 rounded"
                  >
                    {copied === example.category ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4 text-gray-400" />
                    )}
                  </button>
                </div>
                <h4 className="font-medium text-gray-900 mb-1">{example.title}</h4>
                <p className="text-xs text-gray-600 line-clamp-2">{example.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Main Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Image Upload */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Image (Optional)</h3>
            
            {!imagePreview ? (
              <div
                className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-colors ${
                  dragActive 
                    ? 'border-blue-400 bg-blue-50' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => e.target.files[0] && handleFile(e.target.files[0])}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="space-y-4">
                  <div className="bg-gray-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                    <Upload className="h-8 w-8 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-gray-900">
                      Drop your image here, or click to browse
                    </p>
                    <p className="text-gray-500">
                      PNG, JPG, GIF up to 10MB
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-xl"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Text Inputs */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Thumbnail Details</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                placeholder="Enter your thumbnail title..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description (for AI background generation)
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Describe the style, mood, colors, or scene you want for your thumbnail..."
              />
              <p className="text-sm text-gray-500 mt-1">
                This helps our AI generate the perfect background for your thumbnail
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={!canProceed}
              className={`inline-flex items-center px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-200 ${
                canProceed
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Continue to Editor
              <ArrowRight className="h-5 w-5 ml-2" />
            </button>
          </div>
        </form>
      </div>
    </ModernLayout>
  );
};

export default ModernUpload;
