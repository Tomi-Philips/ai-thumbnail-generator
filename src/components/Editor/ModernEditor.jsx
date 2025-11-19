import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { generatePollinationsImage, CLOUDINARY_CONFIG } from '../../config/apis';
import {
  ArrowLeft,
  Save,
  Download,
  Type,
  Palette,
  Sparkles,
  Plus,
  Trash2,
  Move,
  RotateCcw,
  Zap,
  Image as ImageIcon
} from 'lucide-react';

// Helper function to convert dataURL to blob
const dataURLToBlob = (dataURL) => {
  const arr = dataURL.split(',');
  const mime = arr[0].match(/:(.*?);/)[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);

  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }

  return new Blob([u8arr], { type: mime });
};

const ModernEditor = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const [thumbnailData, setThumbnailData] = useState(null);
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [textElements, setTextElements] = useState([]);
  const [imageElements, setImageElements] = useState([]);
  const [selectedImageId, setSelectedImageId] = useState(null);
  const [selectedTextId, setSelectedTextId] = useState(null);
  const [editingText, setEditingText] = useState('');
  const [isGeneratingBg, setIsGeneratingBg] = useState(false);
  const [saving, setSaving] = useState(false);

  // Text editing states
  const [newText, setNewText] = useState('');
  const [textColor, setTextColor] = useState('#ffffff');
  const [fontSize, setFontSize] = useState(48);
  const [fontWeight, setFontWeight] = useState('bold');
  const [fontFamily, setFontFamily] = useState('Arial');
  const [textAlign, setTextAlign] = useState('center');
  const [textShadow, setTextShadow] = useState(true);
  const [textStroke, setTextStroke] = useState(false);
  const [strokeColor, setStrokeColor] = useState('#000000');
  const [strokeWidth, setStrokeWidth] = useState(2);

  useEffect(() => {
    const data = sessionStorage.getItem('thumbnailData');
    if (data) {
      const parsed = JSON.parse(data);
      setThumbnailData(parsed);
      if (parsed.image) {
        setBackgroundImage(parsed.image);
      }
      // Add default title text
      if (parsed.title) {
        setTextElements([{
          id: Date.now(),
          text: parsed.title,
          x: 640,
          y: 200,
          color: '#ffffff',
          fontSize: 64,
          fontWeight: 'bold',
          shadow: true
        }]);
      }
    }
  }, []);

  const generateBackground = async () => {
    if (!thumbnailData?.description) return;
    
    setIsGeneratingBg(true);
    try {
      const prompt = `YouTube thumbnail background: ${thumbnailData.description}, vibrant colors, high contrast, professional, 1280x720`;
      const imageUrl = await generatePollinationsImage(prompt);
      setBackgroundImage(imageUrl);
    } catch (error) {
      console.error('Error generating background:', error);
    } finally {
      setIsGeneratingBg(false);
    }
  };

  const addTextElement = () => {
    if (!newText.trim()) return;

    const element = {
      id: Date.now(),
      text: newText,
      x: 640,
      y: 360,
      color: textColor,
      fontSize: fontSize,
      fontWeight: fontWeight,
      fontFamily: fontFamily,
      textAlign: textAlign,
      shadow: textShadow,
      stroke: textStroke,
      strokeColor: strokeColor,
      strokeWidth: strokeWidth
    };

    setTextElements(prev => [...prev, element]);
    setNewText('');
  };

  const deleteTextElement = (id) => {
    setTextElements(prev => prev.filter(el => el.id !== id));
  };

  const updateTextElement = (id, updates) => {
    setTextElements(prev => prev.map(el =>
      el.id === id ? { ...el, ...updates } : el
    ));
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('Image file size must be less than 10MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const imageUrl = e.target.result;
      const img = new Image();
      img.onload = () => {
        const imageElement = {
          id: Date.now(),
          src: imageUrl,
          x: 640, // Center X
          y: 360, // Center Y
          width: img.width,
          height: img.height,
          scale: 0.5, // Default scale for preview
          rotation: 0
        };
        setImageElements(prev => [...prev, imageElement]);
      };
      img.src = imageUrl;
    };
    reader.readAsDataURL(file);

    // Reset file input
    event.target.value = '';
  };

  const deleteImageElement = (id) => {
    setImageElements(prev => prev.filter(el => el.id !== id));
  };

  const updateImageElement = (id, updates) => {
    setImageElements(prev => prev.map(el =>
      el.id === id ? { ...el, ...updates } : el
    ));
  };

  const startEditingText = (id) => {
    const textElement = textElements.find(el => el.id === id);
    if (textElement) {
      setSelectedTextId(id);
      setEditingText(textElement.text);
    }
  };

  const saveTextEdit = () => {
    if (selectedTextId && editingText.trim()) {
      updateTextElement(selectedTextId, { text: editingText.trim() });
      setSelectedTextId(null);
      setEditingText('');
    }
  };

  const cancelTextEdit = () => {
    setSelectedTextId(null);
    setEditingText('');
  };

  const downloadThumbnail = async () => {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1280;
      canvas.height = 720;
      const ctx = canvas.getContext('2d');

      // Background
      if (backgroundImage) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise((resolve) => {
          img.onload = resolve;
          img.src = backgroundImage;
        });
        ctx.drawImage(img, 0, 0, 1280, 720);
      } else {
        ctx.fillStyle = '#1f2937';
        ctx.fillRect(0, 0, 1280, 720);
      }

      // Text elements
      textElements.forEach(element => {
        ctx.font = `${element.fontWeight || 'bold'} ${element.fontSize || 48}px ${element.fontFamily || 'Arial'}`;
        ctx.fillStyle = element.color || '#ffffff';
        ctx.textAlign = element.textAlign || 'center';
        ctx.textBaseline = 'middle';

        // Apply shadow if enabled
        if (element.shadow) {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
          ctx.shadowBlur = 4;
          ctx.shadowOffsetX = 2;
          ctx.shadowOffsetY = 2;
        } else {
          ctx.shadowColor = 'transparent';
        }

        // Apply stroke if enabled
        if (element.stroke) {
          ctx.strokeStyle = element.strokeColor || '#000000';
          ctx.lineWidth = element.strokeWidth || 2;
          const lines = element.text.split('\n');
          lines.forEach((line, index) => {
            const y = element.y + (index * element.fontSize * 1.2);
            ctx.strokeText(line, element.x, y);
          });
        }

        // Fill text
        const lines = element.text.split('\n');
        lines.forEach((line, index) => {
          const y = element.y + (index * element.fontSize * 1.2);
          ctx.fillText(line, element.x, y);
        });

        // Reset shadow
        ctx.shadowColor = 'transparent';
      });

      // Download
      const link = document.createElement('a');
      link.download = `${thumbnailData?.title || 'thumbnail'}.png`;
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      console.error('Error downloading thumbnail:', error);
    }
  };



  const saveThumbnail = async () => {
    if (!currentUser) {
      alert('Please log in to save thumbnails');
      return;
    }

    setSaving(true);
    try {
      // Create a new canvas for saving (same as download function)
      const canvas = document.createElement('canvas');
      canvas.width = 1280;
      canvas.height = 720;
      const ctx = canvas.getContext('2d');


      // Background
      if (backgroundImage) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
          img.src = backgroundImage;
        });
        ctx.drawImage(img, 0, 0, 1280, 720);
      } else {
        ctx.fillStyle = '#1f2937';
        ctx.fillRect(0, 0, 1280, 720);
      }

      // Image elements
      for (const element of imageElements) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise((resolve) => {
          img.onload = resolve;
          img.src = element.src;
        });

        ctx.save();
        ctx.translate(element.x, element.y);
        ctx.rotate((element.rotation || 0) * Math.PI / 180);
        ctx.scale(element.scale || 1, element.scale || 1);
        ctx.drawImage(img, -element.width / 2, -element.height / 2, element.width, element.height);
        ctx.restore();
      }

      // Image elements
      for (const element of imageElements) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise((resolve) => {
          img.onload = resolve;
          img.src = element.src;
        });

        ctx.save();
        ctx.translate(element.x, element.y);
        ctx.rotate((element.rotation || 0) * Math.PI / 180);
        ctx.scale(element.scale || 1, element.scale || 1);
        ctx.drawImage(img, -element.width / 2, -element.height / 2, element.width, element.height);
        ctx.restore();
      }

      // Text elements
      textElements.forEach(element => {
        ctx.font = `${element.fontWeight || 'bold'} ${element.fontSize || 48}px ${element.fontFamily || 'Arial'}`;
        ctx.fillStyle = element.color || '#ffffff';
        ctx.textAlign = element.textAlign || 'center';
        ctx.textBaseline = 'middle';

        // Apply shadow if enabled
        if (element.shadow) {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
          ctx.shadowBlur = 4;
          ctx.shadowOffsetX = 2;
          ctx.shadowOffsetY = 2;
        } else {
          ctx.shadowColor = 'transparent';
        }

        // Apply stroke if enabled
        if (element.stroke) {
          ctx.strokeStyle = element.strokeColor || '#000000';
          ctx.lineWidth = element.strokeWidth || 2;
          const lines = element.text.split('\n');
          lines.forEach((line, index) => {
            const y = element.y + (index * element.fontSize * 1.2);
            ctx.strokeText(line, element.x, y);
          });
        }

        // Fill text
        const lines = element.text.split('\n');
        lines.forEach((line, index) => {
          const y = element.y + (index * element.fontSize * 1.2);
          ctx.fillText(line, element.x, y);
        });

        // Reset shadow
        ctx.shadowColor = 'transparent';
      });


      // Convert canvas to blob using dataURL method (most compatible)
      const dataURL = canvas.toDataURL('image/png', 0.9);

      if (!dataURL || dataURL === 'data:,') {
        throw new Error('Canvas appears to be empty - no data URL generated');
      }

      // Convert dataURL to blob using our helper function
      const blob = dataURLToBlob(dataURL);


      if (!blob || blob.size === 0) {
        throw new Error('Failed to create blob - blob is empty');
      }

      // Upload image to Cloudinary

      const formData = new FormData();
      formData.append('file', blob);
      formData.append('upload_preset', 'ml_default'); // Use default unsigned preset
      formData.append('folder', `thumbnails/${currentUser.uid}`);
      formData.append('public_id', `thumbnail_${Date.now()}`);

      const cloudinaryUrl = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.CLOUD_NAME}/image/upload`;

      let imageUrl;
      try {
        const response = await fetch(cloudinaryUrl, {
          method: 'POST',
          body: formData
        });

        if (!response.ok) {
          throw new Error(`Cloudinary upload failed: ${response.status} ${response.statusText}`);
        }

        const result = await response.json();
        imageUrl = result.secure_url;

      } catch (error) {
        console.error('Cloudinary upload failed:', error);

        // Fallback: Create smaller image and save as base64
        const smallCanvas = document.createElement('canvas');
        smallCanvas.width = 640; // Half size
        smallCanvas.height = 360;
        const smallCtx = smallCanvas.getContext('2d');

        // Draw scaled down version
        if (backgroundImage) {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
            img.src = backgroundImage;
          });
          smallCtx.drawImage(img, 0, 0, 640, 360);
        } else {
          smallCtx.fillStyle = '#1f2937';
          smallCtx.fillRect(0, 0, 640, 360);
        }

        // Draw scaled images
        for (const element of imageElements) {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          await new Promise((resolve) => {
            img.onload = resolve;
            img.src = element.src;
          });

          smallCtx.save();
          smallCtx.translate(element.x * 0.5, element.y * 0.5);
          smallCtx.rotate((element.rotation || 0) * Math.PI / 180);
          smallCtx.scale((element.scale || 1) * 0.5, (element.scale || 1) * 0.5);
          smallCtx.drawImage(img, -element.width / 2, -element.height / 2, element.width, element.height);
          smallCtx.restore();
        }

        // Draw scaled text
        textElements.forEach(element => {
          smallCtx.font = `${element.fontWeight || 'bold'} ${(element.fontSize || 48) * 0.5}px ${element.fontFamily || 'Arial'}`;
          smallCtx.fillStyle = element.color || '#ffffff';
          smallCtx.textAlign = element.textAlign || 'center';
          smallCtx.textBaseline = 'middle';

          if (element.shadow) {
            smallCtx.shadowColor = 'rgba(0, 0, 0, 0.8)';
            smallCtx.shadowBlur = 2;
            smallCtx.shadowOffsetX = 1;
            smallCtx.shadowOffsetY = 1;
          }

          if (element.stroke) {
            smallCtx.strokeStyle = element.strokeColor || '#000000';
            smallCtx.lineWidth = (element.strokeWidth || 2) * 0.5;
            const lines = element.text.split('\n');
            lines.forEach((line, index) => {
              const y = element.y * 0.5 + (index * element.fontSize * 0.6);
              smallCtx.strokeText(line, element.x * 0.5, y);
            });
          }

          const lines = element.text.split('\n');
          lines.forEach((line, index) => {
            const y = element.y * 0.5 + (index * element.fontSize * 0.6);
            smallCtx.fillText(line, element.x * 0.5, y);
          });
          smallCtx.shadowColor = 'transparent';
        });

        imageUrl = smallCanvas.toDataURL('image/jpeg', 0.7); // Lower quality JPEG
      }

      // Save thumbnail data to Firestore
      const thumbnailDoc = {
        title: thumbnailData?.title || `Thumbnail ${new Date().toLocaleDateString()}`,
        description: thumbnailData?.description || '',
        imageUrl: imageUrl,
        userId: currentUser.uid,
        textElements: textElements,
        imageElements: imageElements,
        backgroundImage: backgroundImage,
        createdAt: serverTimestamp(),
        views: 0,
        likes: 0,
        type: thumbnailData?.type || 'custom',
        aiGenerated: !!backgroundImage,
        // Add metadata for debugging
        saveMethod: imageUrl.startsWith('data:') ? 'base64_fallback' : 'cloudinary',
        blobSize: blob.size,
        timestamp: new Date().toISOString()
      };

      await addDoc(collection(db, 'thumbnails'), thumbnailDoc);

      alert('Thumbnail saved successfully!');
      navigate('/gallery');
    } catch (error) {
      console.error('Error saving thumbnail:', error);
      alert(`Failed to save thumbnail: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/dashboard')}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-xl shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors mr-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Thumbnail Editor</h1>
              <p className="text-sm text-gray-600">Design your perfect thumbnail with AI-powered tools</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={saveThumbnail}
              disabled={saving}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              <Save className="h-4 w-4 mr-2" />
              {saving ? 'Saving...' : 'Save'}
            </button>
            <button
              onClick={downloadThumbnail}
              className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors"
            >
              <Download className="h-4 w-4 mr-2" />
              Download PNG
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-80px)]">
        {/* Left Sidebar - Tools */}
        <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Background Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <Palette className="h-5 w-5 mr-2" />
                Background
              </h3>
              
              {thumbnailData?.description && (
                <button
                  onClick={generateBackground}
                  disabled={isGeneratingBg}
                  className="w-full flex items-center justify-center px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 transition-colors"
                >
                  <Sparkles className="h-4 w-4 mr-2" />
                  {isGeneratingBg ? 'Generating...' : 'Generate AI Background'}
                </button>
              )}
              
              <div className="text-sm text-gray-600">
                {backgroundImage ? (
                  <div className="flex items-center text-green-600">
                    <ImageIcon className="h-4 w-4 mr-1" />
                    Background loaded
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Zap className="h-4 w-4 mr-1" />
                    {thumbnailData?.description ? 'Click to generate background' : 'Add description to generate background'}
                  </div>
                )}
              </div>
            </div>

            {/* Image Tools */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <ImageIcon className="h-5 w-5 mr-2" />
                Add Images
              </h3>

              <div className="space-y-3">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />

                <p className="text-xs text-gray-500">
                  Upload PNG, JPG, or GIF files (max 10MB)
                </p>
              </div>
            </div>

            {/* Text Tools */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <Type className="h-5 w-5 mr-2" />
                Add Text
              </h3>
              
              <div className="space-y-3">
                <input
                  type="text"
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter text..."
                />
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
                    <input
                      type="color"
                      value={textColor}
                      onChange={(e) => setTextColor(e.target.value)}
                      className="w-full h-10 border border-gray-300 rounded-lg cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Size</label>
                    <input
                      type="range"
                      min="20"
                      max="120"
                      value={fontSize}
                      onChange={(e) => setFontSize(parseInt(e.target.value))}
                      className="w-full"
                    />
                    <div className="text-xs text-gray-500 text-center">{fontSize}px</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Font</label>
                    <select
                      value={fontFamily}
                      onChange={(e) => setFontFamily(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="Arial">Arial</option>
                      <option value="Helvetica">Helvetica</option>
                      <option value="Times New Roman">Times New Roman</option>
                      <option value="Georgia">Georgia</option>
                      <option value="Verdana">Verdana</option>
                      <option value="Impact">Impact</option>
                      <option value="Comic Sans MS">Comic Sans MS</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Align</label>
                    <select
                      value={textAlign}
                      onChange={(e) => setTextAlign(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="left">Left</option>
                      <option value="center">Center</option>
                      <option value="right">Right</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={fontWeight === 'bold'}
                      onChange={(e) => setFontWeight(e.target.checked ? 'bold' : 'normal')}
                      className="mr-2"
                    />
                    <span className="text-sm">Bold</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={textShadow}
                      onChange={(e) => setTextShadow(e.target.checked)}
                      className="mr-2"
                    />
                    <span className="text-sm">Shadow</span>
                  </label>
                </div>

                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={textStroke}
                      onChange={(e) => setTextStroke(e.target.checked)}
                      className="mr-2"
                    />
                    <span className="text-sm">Text Outline</span>
                  </label>

                  {textStroke && (
                    <div className="grid grid-cols-2 gap-3 ml-6">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Outline Color</label>
                        <input
                          type="color"
                          value={strokeColor}
                          onChange={(e) => setStrokeColor(e.target.value)}
                          className="w-full h-8 border border-gray-300 rounded cursor-pointer"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Width</label>
                        <input
                          type="range"
                          min="1"
                          max="8"
                          value={strokeWidth}
                          onChange={(e) => setStrokeWidth(parseInt(e.target.value))}
                          className="w-full"
                        />
                        <div className="text-xs text-gray-500 text-center">{strokeWidth}px</div>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  onClick={addTextElement}
                  disabled={!newText.trim()}
                  className="w-full flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Text
                </button>
              </div>
            </div>

            {/* Image Elements List */}
            {imageElements.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Image Elements</h3>
                <div className="space-y-2">
                  {imageElements.map((element) => (
                    <div
                      key={element.id}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        selectedImageId === element.id ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
                      }`}
                      onClick={() => setSelectedImageId(element.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">Image {imageElements.indexOf(element) + 1}</p>
                          <p className="text-xs text-gray-500">{Math.round(element.width * (element.scale || 1))}x{Math.round(element.height * (element.scale || 1))}px</p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteImageElement(element.id);
                            if (selectedImageId === element.id) {
                              setSelectedImageId(null);
                            }
                          }}
                          className="ml-2 p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Selected Image Controls */}
                {selectedImageId && (
                  <div className="space-y-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
                    <h4 className="text-sm font-semibold text-blue-900">Image Controls</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-medium text-blue-800 mb-1">Size Scale</label>
                        <input
                          type="range"
                          min="0.1"
                          max="2"
                          step="0.1"
                          value={imageElements.find(el => el.id === selectedImageId)?.scale || 0.5}
                          onChange={(e) => updateImageElement(selectedImageId, { scale: parseFloat(e.target.value) })}
                          className="w-full"
                        />
                        <div className="text-xs text-blue-600 text-center">
                          {Math.round((imageElements.find(el => el.id === selectedImageId)?.scale || 0.5) * 100)}%
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-blue-800 mb-1">Rotation</label>
                        <input
                          type="range"
                          min="-180"
                          max="180"
                          step="15"
                          value={imageElements.find(el => el.id === selectedImageId)?.rotation || 0}
                          onChange={(e) => updateImageElement(selectedImageId, { rotation: parseInt(e.target.value) })}
                          className="w-full"
                        />
                        <div className="text-xs text-blue-600 text-center">
                          {imageElements.find(el => el.id === selectedImageId)?.rotation || 0}°
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Text Elements List */}
            {textElements.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Text Elements</h3>
                <div className="space-y-2">
                  {textElements.map((element) => (
                    <div
                      key={element.id}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        selectedTextId === element.id ? 'bg-green-50 border border-green-200' : 'bg-gray-50'
                      }`}
                      onClick={() => startEditingText(element.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{element.text}</p>
                          <p className="text-xs text-gray-500">{element.fontSize}px, {element.color}</p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteTextElement(element.id);
                            if (selectedTextId === element.id) {
                              setSelectedTextId(null);
                              setEditingText('');
                            }
                          }}
                          className="ml-2 p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Text Editing Controls */}
                {selectedTextId && (
                  <div className="space-y-4 p-4 bg-green-50 rounded-xl border border-green-200">
                    <h4 className="text-sm font-semibold text-green-900">Edit Text</h4>
                    <div className="space-y-3">
                      <textarea
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        className="w-full px-3 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 resize-none"
                        rows="4"
                        placeholder="Enter your text... Use line breaks for multi-line text"
                      />
                      <div className="text-xs text-green-700">
                        💡 Tip: Press Enter for line breaks in your text
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setEditingText(editingText + '\n')}
                          className="px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                          title="Add line break"
                        >
                          ↵ Line Break
                        </button>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={saveTextEdit}
                          disabled={!editingText.trim()}
                          className="flex-1 px-3 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
                        >
                          Save Changes
                        </button>
                        <button
                          onClick={cancelTextEdit}
                          className="px-3 py-2 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tips */}
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
              <div className="flex items-start">
                <Move className="h-5 w-5 text-blue-600 mr-2 mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-blue-900">Pro Tip</h4>
                  <p className="text-sm text-blue-700 mt-1">
                    Click and drag text elements on the canvas to move them around!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Canvas Area */}
        <div className="flex-1 p-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-full">
            <div className="mb-6 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">Preview (1280x720)</h3>
              <div className="text-sm text-gray-600">
                Click and drag text elements to move them
              </div>
            </div>
            
            <div className="flex justify-center">
              <div
                ref={canvasRef}
                className="relative border-2 border-gray-300 rounded-lg overflow-hidden bg-gray-900 cursor-pointer"
                style={{ width: '640px', height: '360px' }}
                onClick={() => {
                  setSelectedImageId(null);
                  setSelectedTextId(null);
                  setEditingText('');
                }}
              >
                {/* Background */}
                {backgroundImage && (
                  <img
                    src={backgroundImage}
                    alt="Background"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}

                {/* Image Elements */}
                {imageElements.map((element) => (
                  <img
                    key={element.id}
                    src={element.src}
                    alt="Uploaded"
                    className={`absolute cursor-move select-none ${selectedImageId === element.id ? 'ring-2 ring-blue-500' : ''}`}
                    style={{
                      left: `${(element.x / 1280) * 100}%`,
                      top: `${(element.y / 720) * 100}%`,
                      width: `${(element.width * (element.scale || 0.5)) / 1280 * 100}%`,
                      height: `${(element.height * (element.scale || 0.5)) / 720 * 100}%`,
                      transform: `translate(-50%, -50%) rotate(${element.rotation || 0}deg)`,
                      objectFit: 'contain'
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedImageId(element.id);
                    }}
                    onMouseDown={(e) => {
                      e.stopPropagation();
                      const startX = e.clientX;
                      const startY = e.clientY;
                      const startElementX = element.x;
                      const startElementY = element.y;

                      const handleMouseMove = (e) => {
                        const deltaX = e.clientX - startX;
                        const deltaY = e.clientY - startY;
                        const rect = canvasRef.current.getBoundingClientRect();
                        const newX = startElementX + (deltaX / rect.width) * 1280;
                        const newY = startElementY + (deltaY / rect.height) * 720;
                        updateImageElement(element.id, { x: newX, y: newY });
                      };

                      const handleMouseUp = () => {
                        document.removeEventListener('mousemove', handleMouseMove);
                        document.removeEventListener('mouseup', handleMouseUp);
                      };

                      document.addEventListener('mousemove', handleMouseMove);
                      document.addEventListener('mouseup', handleMouseUp);
                    }}
                  />
                ))}

                {/* Text Elements */}
                {textElements.map((element) => (
                  <div
                    key={element.id}
                    className={`absolute cursor-move select-none ${
                      selectedTextId === element.id ? 'ring-2 ring-green-500 bg-green-100 bg-opacity-20' : ''
                    }`}
                    style={{
                      left: `${(element.x / 1280) * 100}%`,
                      top: `${(element.y / 720) * 100}%`,
                      transform: 'translate(-50%, -50%)',
                      color: element.color,
                      fontSize: `${element.fontSize * 0.5}px`, // Scale font size for preview
                      fontWeight: element.fontWeight,
                      fontFamily: element.fontFamily || 'Arial',
                      textAlign: element.textAlign || 'center',
                      textShadow: element.shadow ? '1px 1px 2px rgba(0,0,0,0.8)' : 'none',
                      WebkitTextStroke: element.stroke ? `${element.strokeWidth * 0.5}px ${element.strokeColor}` : 'none'
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      startEditingText(element.id);
                    }}
                    onMouseDown={(e) => {
                      e.stopPropagation();
                      const startX = e.clientX;
                      const startY = e.clientY;
                      const startElementX = element.x;
                      const startElementY = element.y;

                      const handleMouseMove = (e) => {
                        const deltaX = e.clientX - startX;
                        const deltaY = e.clientY - startY;
                        const rect = canvasRef.current.getBoundingClientRect();
                        const newX = startElementX + (deltaX / rect.width) * 1280;
                        const newY = startElementY + (deltaY / rect.height) * 720;
                        updateTextElement(element.id, { x: newX, y: newY });
                      };

                      const handleMouseUp = () => {
                        document.removeEventListener('mousemove', handleMouseMove);
                        document.removeEventListener('mouseup', handleMouseUp);
                      };

                      document.addEventListener('mousemove', handleMouseMove);
                      document.addEventListener('mouseup', handleMouseUp);
                    }}
                  >
                    {element.text.split('\n').map((line, index) => (
                      <span key={index}>
                        {line}
                        {index < element.text.split('\n').length - 1 && <br />}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModernEditor;
