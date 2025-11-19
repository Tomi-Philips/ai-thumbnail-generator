import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Image, 
  Zap, 
  Users, 
  Download, 
  Palette, 
  Brain, 
  Shield,
  ArrowRight,
  CheckCircle,
  Star,
  Play
} from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: <Brain className="h-8 w-8 text-blue-600" />,
      title: "AI-Powered Creation",
      description: "Generate stunning backgrounds and extract captions using advanced AI technology"
    },
    {
      icon: <Palette className="h-8 w-8 text-purple-600" />,
      title: "Professional Editor",
      description: "Drag-and-drop interface with text styling, backgrounds, and real-time preview"
    },
    {
      icon: <Zap className="h-8 w-8 text-yellow-600" />,
      title: "Lightning Fast",
      description: "Create professional thumbnails in minutes, not hours"
    },
    {
      icon: <Shield className="h-8 w-8 text-green-600" />,
      title: "100% Free",
      description: "No hidden costs, no subscriptions. Completely free forever"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "YouTuber",
      content: "This tool transformed my channel! My click-through rates increased by 40% after using these AI-generated thumbnails.",
      rating: 5
    },
    {
      name: "Mike Chen",
      role: "Content Creator",
      content: "Finally, a free tool that actually works! The AI features are incredible and save me hours of work.",
      rating: 5
    },
    {
      name: "Emma Davis",
      role: "Blogger",
      content: "The drag-and-drop editor is so intuitive. I can create professional thumbnails without any design experience.",
      rating: 5
    }
  ];

  const stats = [
    { number: "10K+", label: "Thumbnails Created" },
    { number: "5K+", label: "Happy Users" },
    { number: "100%", label: "Free Forever" },
    { number: "24/7", label: "Available" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Image className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">ThumbnailGen AI</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                to="/login"
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Get Started Free
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-32 w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-gradient-to-br from-pink-400 to-yellow-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                <Sparkles className="h-4 w-4" />
                <span>Powered by AI • 100% Free</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Create Stunning
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                {" "}AI Thumbnails
              </span>
              <br />
              in Minutes
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Create eye-catching thumbnails in minutes! Upload an image or start from scratch.
              Our AI generates backgrounds, suggests text, and helps you design like a pro.
              Perfect for YouTube, blogs, and social media.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/signup"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors flex items-center"
              >
                Start Creating Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/test-examples"
                className="flex items-center text-gray-700 hover:text-gray-900 px-6 py-4 rounded-lg border border-gray-300 hover:border-gray-400 transition-all duration-200 hover:shadow-md group"
              >
                <div className="bg-green-600 p-2 rounded-full mr-3 group-hover:scale-110 transition-transform">
                  <Play className="h-4 w-4 text-white" />
                </div>
                <span className="font-medium">View Test Examples</span>
              </Link>
            </div>
            
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-gray-900">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live Preview Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              See It In Action
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Watch how easy it is to create professional thumbnails in seconds
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Example 1 - Gaming */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="aspect-video bg-gradient-to-br from-red-500 to-orange-600 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">EPIC WIN!</h3>
                  <p className="text-white/80 text-sm">Gaming Thumbnail</p>
                </div>
              </div>
              <h4 className="font-semibold mb-2">Gaming Content</h4>
              <p className="text-blue-100 text-sm">Perfect for gaming videos, streams, and highlights</p>
            </div>

            {/* Example 2 - Tutorial */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative text-center">
                  <h3 className="text-xl font-bold text-white mb-2">How to Code</h3>
                  <p className="text-white/80 text-sm">Tutorial Series</p>
                </div>
              </div>
              <h4 className="font-semibold mb-2">Educational Content</h4>
              <p className="text-blue-100 text-sm">Great for tutorials, courses, and how-to videos</p>
            </div>

            {/* Example 3 - Product */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="aspect-video bg-gradient-to-br from-green-500 to-teal-600 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative text-center">
                  <h3 className="text-xl font-bold text-white mb-2">REVIEW</h3>
                  <p className="text-white/80 text-sm">iPhone 15 Pro</p>
                </div>
              </div>
              <h4 className="font-semibold mb-2">Product Reviews</h4>
              <p className="text-blue-100 text-sm">Ideal for unboxings, reviews, and product showcases</p>
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/signup"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-900 rounded-xl font-semibold hover:bg-blue-50 transition-colors shadow-lg"
            >
              Try It Now - It's Free!
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Create Amazing Thumbnails
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Powerful AI tools and professional editing features, all in one free platform
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Create professional thumbnails in just 3 simple steps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload or Start Fresh</h3>
              <p className="text-gray-600 mb-3">
                Upload a video screenshot, product photo, or skip this step entirely.
                Our AI analyzes your image and suggests perfect titles.
              </p>
              <div className="bg-blue-50 p-3 rounded-lg text-sm text-blue-800">
                <strong>Examples:</strong> Gaming screenshots, product photos, selfies, or nothing at all!
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Design with AI</h3>
              <p className="text-gray-600 mb-3">
                Add catchy text, choose colors, and let AI generate stunning backgrounds.
                Drag and drop elements anywhere you want.
              </p>
              <div className="bg-purple-50 p-3 rounded-lg text-sm text-purple-800">
                <strong>AI Magic:</strong> "Gaming setup with RGB lights" → Beautiful background generated!
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Download & Use</h3>
              <p className="text-gray-600 mb-3">
                Get your thumbnail in perfect 1280x720 resolution.
                Ready for YouTube, Instagram, blogs, or any platform.
              </p>
              <div className="bg-green-50 p-3 rounded-lg text-sm text-green-800">
                <strong>Perfect for:</strong> YouTube videos, blog posts, social media, course thumbnails
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know to get started
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Do I need to upload an image to create a thumbnail?
              </h3>
              <p className="text-gray-600">
                No! You can create thumbnails from scratch using just text and AI-generated backgrounds.
                Or upload a screenshot, product photo, or any image as a starting point.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                What kind of images should I upload?
              </h3>
              <p className="text-gray-600">
                Perfect images include: video screenshots, product photos, selfies for vlogs,
                gaming captures, or any image related to your content. Our AI will analyze it and suggest titles.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                How does the AI background generation work?
              </h3>
              <p className="text-gray-600">
                Simply describe what you want: "futuristic city with neon lights", "cozy coffee shop",
                or "gaming setup with RGB". Our AI creates professional backgrounds in seconds!
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Is it really free forever?
              </h3>
              <p className="text-gray-600">
                Yes! We use free AI services and cloud storage. You get unlimited thumbnail creation,
                AI backgrounds, and downloads at no cost.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Loved by Content Creators
            </h2>
            <p className="text-xl text-gray-600">
              See what our users are saying about ThumbnailGen AI
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600 text-sm">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Create Amazing Thumbnails?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of content creators who are already using ThumbnailGen AI
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center"
            >
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
          
          <div className="mt-8 flex items-center justify-center space-x-6 text-blue-100">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              <span>No Credit Card Required</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              <span>100% Free Forever</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Image className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">ThumbnailGen AI</span>
            </div>
            <p className="text-gray-400 mb-4">
              Create stunning AI-powered thumbnails for free
            </p>
            <div className="flex justify-center space-x-6 text-sm text-gray-400">
              <Link to="/login" className="hover:text-white">Sign In</Link>
              <Link to="/signup" className="hover:text-white">Sign Up</Link>
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
              <p>&copy; 2024 ThumbnailGen AI. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
