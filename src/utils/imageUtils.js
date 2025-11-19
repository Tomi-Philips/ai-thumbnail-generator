// Image utility functions for the thumbnail generator

/**
 * Convert file to base64 string
 * @param {File} file - The file to convert
 * @returns {Promise<string>} Base64 string
 */
export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
};

/**
 * Resize image to specific dimensions
 * @param {string} imageSrc - Image source URL
 * @param {number} width - Target width
 * @param {number} height - Target height
 * @returns {Promise<string>} Resized image as data URL
 */
export const resizeImage = (imageSrc, width = 1280, height = 720) => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      canvas.width = width;
      canvas.height = height;
      
      // Calculate aspect ratio to maintain proportions
      const aspectRatio = img.width / img.height;
      const targetAspectRatio = width / height;
      
      let drawWidth, drawHeight, offsetX = 0, offsetY = 0;
      
      if (aspectRatio > targetAspectRatio) {
        // Image is wider than target
        drawHeight = height;
        drawWidth = height * aspectRatio;
        offsetX = (width - drawWidth) / 2;
      } else {
        // Image is taller than target
        drawWidth = width;
        drawHeight = width / aspectRatio;
        offsetY = (height - drawHeight) / 2;
      }
      
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      resolve(canvas.toDataURL('image/png'));
    };
    
    img.src = imageSrc;
  });
};

/**
 * Validate image file
 * @param {File} file - File to validate
 * @returns {Object} Validation result
 */
export const validateImageFile = (file) => {
  const maxSize = 10 * 1024 * 1024; // 10MB
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  
  if (!file) {
    return { valid: false, error: 'No file selected' };
  }
  
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: 'Invalid file type. Please upload JPG, PNG, GIF, or WebP images.' };
  }
  
  if (file.size > maxSize) {
    return { valid: false, error: 'File size too large. Please upload images smaller than 10MB.' };
  }
  
  return { valid: true };
};

/**
 * Generate thumbnail preview
 * @param {File} file - Image file
 * @returns {Promise<string>} Preview URL
 */
export const generatePreview = (file) => {
  return new Promise((resolve, reject) => {
    const validation = validateImageFile(file);
    if (!validation.valid) {
      reject(new Error(validation.error));
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
};

/**
 * Download image from URL
 * @param {string} url - Image URL
 * @param {string} filename - Download filename
 */
export const downloadImage = async (url, filename = 'thumbnail.png') => {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    const downloadUrl = window.URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    window.URL.revokeObjectURL(downloadUrl);
  } catch (error) {
    console.error('Error downloading image:', error);
    throw new Error('Failed to download image');
  }
};

/**
 * Create image from canvas
 * @param {HTMLCanvasElement} canvas - Canvas element
 * @param {string} format - Image format (png, jpeg)
 * @param {number} quality - Image quality (0-1)
 * @returns {string} Data URL
 */
export const canvasToImage = (canvas, format = 'png', quality = 1) => {
  if (format === 'jpeg') {
    return canvas.toDataURL('image/jpeg', quality);
  }
  return canvas.toDataURL('image/png');
};

/**
 * Load image from URL
 * @param {string} url - Image URL
 * @returns {Promise<HTMLImageElement>} Loaded image element
 */
export const loadImage = (url) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = url;
  });
};
