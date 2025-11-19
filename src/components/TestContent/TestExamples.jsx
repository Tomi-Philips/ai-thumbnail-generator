import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const TestExamples = () => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const testExamples = [
    {
      category: "🎮 Gaming Content",
      examples: [
        {
          title: "EPIC WIN! Clutch Moment",
          description: "Intense gaming moment with victory celebration, bright colors, action-packed scene with gaming setup and RGB lighting"
        },
        {
          title: "TOP 10 Gaming Tips",
          description: "Professional gaming tutorial with modern gaming setup, neon lights, futuristic background with blue and purple colors"
        },
        {
          title: "WORLD RECORD Speedrun",
          description: "Fast-paced gaming achievement with stopwatch, racing elements, dynamic background with motion blur effects"
        }
      ]
    },
    {
      category: "📚 Educational Content",
      examples: [
        {
          title: "How to Code in Python",
          description: "Clean programming tutorial with code editor, modern workspace, minimalist design with blue and white colors"
        },
        {
          title: "Learn JavaScript in 10 Minutes",
          description: "Quick programming lesson with laptop, coffee, modern office setup, professional and clean background"
        },
        {
          title: "Web Development Masterclass",
          description: "Professional coding course with multiple monitors, modern developer workspace, dark theme with accent colors"
        }
      ]
    },
    {
      category: "🛍️ Product Reviews",
      examples: [
        {
          title: "iPhone 15 Pro REVIEW",
          description: "Premium smartphone review with sleek product photography, modern tech background, clean white and silver colors"
        },
        {
          title: "Best Gaming Laptop 2024",
          description: "High-end gaming laptop showcase with RGB keyboard, modern tech setup, dark background with neon accents"
        },
        {
          title: "AirPods Pro vs Sony WH-1000XM5",
          description: "Headphone comparison with both products, clean studio lighting, professional product photography background"
        }
      ]
    },
    {
      category: "🎬 Entertainment",
      examples: [
        {
          title: "Movie Night Recommendations",
          description: "Cozy movie theater with popcorn, comfortable seating, warm lighting, cinema atmosphere with red and gold colors"
        },
        {
          title: "Top 10 Netflix Shows",
          description: "Entertainment list with TV screen, streaming setup, modern living room, comfortable and inviting atmosphere"
        },
        {
          title: "Behind the Scenes Vlog",
          description: "Personal vlog setup with camera equipment, creative workspace, natural lighting, authentic and personal feel"
        }
      ]
    },
    {
      category: "💼 Business & Finance",
      examples: [
        {
          title: "How to Make Money Online",
          description: "Professional business setup with laptop, charts, modern office, success symbols, green and blue color scheme"
        },
        {
          title: "Crypto Trading Guide",
          description: "Financial trading with multiple monitors, charts and graphs, professional trading setup, blue and gold colors"
        },
        {
          title: "Passive Income Strategies",
          description: "Wealth building concept with calculator, money symbols, professional office, success and growth imagery"
        }
      ]
    }
  ];

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          🧪 Test Content Examples
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Copy these examples to test your thumbnail creation! Each example includes a title and description for AI background generation.
        </p>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-blue-800 text-sm">
            <strong>How to use:</strong> Copy the title and description, paste them in the upload form, then watch the AI create amazing backgrounds!
          </p>
        </div>
      </div>

      <div className="space-y-8">
        {testExamples.map((category, categoryIndex) => (
          <div key={categoryIndex} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-4 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-gray-900">{category.category}</h2>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.examples.map((example, exampleIndex) => {
                  const globalIndex = categoryIndex * 100 + exampleIndex;
                  return (
                    <div key={exampleIndex} className="bg-gray-50 rounded-xl p-4 hover:shadow-md transition-shadow">
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-gray-900 text-sm">Title:</h3>
                          <button
                            onClick={() => copyToClipboard(example.title, `title-${globalIndex}`)}
                            className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                          >
                            {copiedIndex === `title-${globalIndex}` ? (
                              <Check className="h-4 w-4 text-green-600" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                        <p className="text-gray-800 font-medium bg-white p-3 rounded-lg border text-sm">
                          {example.title}
                        </p>
                      </div>
                      
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-gray-900 text-sm">Description:</h3>
                          <button
                            onClick={() => copyToClipboard(example.description, `desc-${globalIndex}`)}
                            className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                          >
                            {copiedIndex === `desc-${globalIndex}` ? (
                              <Check className="h-4 w-4 text-green-600" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                        <p className="text-gray-600 bg-white p-3 rounded-lg border text-xs leading-relaxed">
                          {example.description}
                        </p>
                      </div>
                      
                      <div className="mt-4 flex space-x-2">
                        <button
                          onClick={() => copyToClipboard(example.title, `title-${globalIndex}`)}
                          className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors"
                        >
                          Copy Title
                        </button>
                        <button
                          onClick={() => copyToClipboard(example.description, `desc-${globalIndex}`)}
                          className="flex-1 bg-purple-600 text-white px-3 py-2 rounded-lg text-xs font-medium hover:bg-purple-700 transition-colors"
                        >
                          Copy Description
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Test?</h2>
        <p className="text-gray-600 mb-6">
          Copy any example above and head to the thumbnail creator to see the AI in action!
        </p>
        <a
          href="/upload"
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
        >
          Start Creating Thumbnails
        </a>
      </div>
    </div>
  );
};

export default TestExamples;
