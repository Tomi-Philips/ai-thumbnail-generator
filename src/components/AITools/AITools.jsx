import React, { useState, useEffect } from 'react';
import { generatePollinationsImage } from '../../config/apis';
import ModernLayout from '../Layout/ModernLayout';
import { PageLoader } from '../Common/LoadingSpinner';
import {
  Sparkles,
  Wand2,
  Image,
  Type,
  Palette,
  Download,
  Copy,
  RefreshCw,
  Zap,
  Star,
  Lightbulb
} from 'lucide-react';

const AITools = () => {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('generator');
  const [prompt, setPrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    // Simulate page loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);
  const [suggestions] = useState([
    'Epic gaming setup with RGB lighting and multiple monitors',
    'Modern minimalist workspace with laptop and coffee',
    'Futuristic cyberpunk cityscape at night',
    'Cozy reading nook with books and warm lighting',
    'Professional studio setup for content creation',
    'Vibrant abstract geometric patterns',
    'Nature landscape with mountains and sunset',
    'Tech gadgets on a clean white background'
  ]);

  const handleGenerateImage = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    try {
      const imageUrl = await generatePollinationsImage(prompt);
      setGeneratedImage(imageUrl);
    } catch (error) {
      console.error('Error generating image:', error);
      alert('Failed to generate image. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleUseSuggestion = (suggestion) => {
    setPrompt(suggestion);
  };

  const handleDownloadImage = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = 'ai-generated-background.png';
      link.click();
    }
  };

  const aiTools = [
    {
      id: 'generator',
      name: 'Background Generator',
      icon: Image,
      description: 'Generate stunning backgrounds with AI',
      color: 'from-blue-500 to-purple-500'
    },
    {
      id: 'enhancer',
      name: 'Image Enhancer',
      icon: Sparkles,
      description: 'Enhance and upscale your images',
      color: 'from-green-500 to-teal-500',
      comingSoon: true
    },
    {
      id: 'text-effects',
      name: 'Text Effects',
      icon: Type,
      description: 'AI-powered text styling and effects',
      color: 'from-pink-500 to-rose-500',
      comingSoon: true
    },
    {
      id: 'color-palette',
      name: 'Color Palette',
      icon: Palette,
      description: 'Generate perfect color combinations',
      color: 'from-orange-500 to-red-500',
      comingSoon: true
    }
  ];

  if (loading) {
    return <PageLoader text="Loading AI Tools..." />;
  }

  return (
    <ModernLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-3xl p-8 text-white">
          <div className="flex items-center mb-4">
            <div className="bg-white/20 p-3 rounded-xl mr-4">
              <Wand2 className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2">AI Tools</h1>
              <p className="text-purple-100 text-lg">
                Supercharge your creativity with AI-powered tools
              </p>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="flex items-center">
              <Star className="h-5 w-5 mr-2" />
              <span className="font-medium">New!</span>
              <span className="ml-2">AI Background Generator is now available</span>
            </div>
          </div>
        </div>

        {/* AI Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {aiTools.map((tool) => (
            <div
              key={tool.id}
              onClick={() => !tool.comingSoon && setActiveTab(tool.id)}
              className={`relative bg-white rounded-2xl p-6 shadow-lg border border-gray-100 transition-all duration-300 ${
                !tool.comingSoon 
                  ? 'hover:shadow-xl cursor-pointer hover:-translate-y-1' 
                  : 'opacity-60 cursor-not-allowed'
              } ${activeTab === tool.id ? 'ring-2 ring-blue-500' : ''}`}
            >
              {tool.comingSoon && (
                <div className="absolute top-3 right-3 bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                  Coming Soon
                </div>
              )}
              <div className={`bg-gradient-to-r ${tool.color} p-4 rounded-xl mb-4 inline-block`}>
                <tool.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{tool.name}</h3>
              <p className="text-gray-600">{tool.description}</p>
            </div>
          ))}
        </div>

        {/* Active Tool Content */}
        {activeTab === 'generator' && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center">
                <Image className="h-6 w-6 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">AI Background Generator</h2>
              </div>
              <p className="text-gray-600 mt-2">
                Describe what you want and our AI will create the perfect background for your thumbnail
              </p>
            </div>

            <div className="p-6 space-y-6">
              {/* Prompt Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Describe your ideal background
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., Epic gaming setup with RGB lighting and multiple monitors..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  rows={3}
                />
              </div>

              {/* Suggestions */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <Lightbulb className="h-4 w-4 inline mr-1" />
                  Quick Ideas
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleUseSuggestion(suggestion)}
                      className="text-left p-3 bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors text-sm border border-gray-200 hover:border-blue-300"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerateImage}
                disabled={!prompt.trim() || isGenerating}
                className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Zap className="h-5 w-5 mr-2" />
                    Generate Background
                  </>
                )}
              </button>

              {/* Generated Image */}
              {generatedImage && (
                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-xl overflow-hidden">
                    <img
                      src={generatedImage}
                      alt="Generated background"
                      className="w-full h-64 object-cover"
                    />
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={handleDownloadImage}
                      className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </button>
                    <button
                      onClick={() => navigator.clipboard.writeText(generatedImage)}
                      className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      Copy URL
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </ModernLayout>
  );
};

export default AITools;
