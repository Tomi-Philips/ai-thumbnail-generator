// API Configuration for free services

// Hugging Face API Configuration
export const HUGGING_FACE_CONFIG = {
  API_URL: 'https://api-inference.huggingface.co/models',
  API_TOKEN: import.meta.env.VITE_HUGGING_FACE_API_TOKEN,
  MODELS: {
    IMAGE_CAPTIONING: 'nlpconnect/vit-gpt2-image-captioning',
    TEXT_GENERATION: 'gpt2',
    TEXT_TO_IMAGE: 'runwayml/stable-diffusion-v1-5'
  }
};

// Pollinations AI Configuration (No API key needed - completely free)
export const POLLINATIONS_CONFIG = {
  BASE_URL: 'https://image.pollinations.ai/prompt',
  PARAMS: {
    width: 1280,
    height: 720,
    model: 'flux',
    enhance: true
  }
};

// Cloudinary Configuration
export const CLOUDINARY_CONFIG = {
  CLOUD_NAME: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME,
  API_KEY: import.meta.env.VITE_CLOUDINARY_API_KEY,
  API_SECRET: import.meta.env.VITE_CLOUDINARY_API_SECRET,
  UPLOAD_PRESET: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'thumbnail_uploads'
};

// API Helper Functions
export const generatePollinationsImage = async (prompt) => {
  const url = `${POLLINATIONS_CONFIG.BASE_URL}/${encodeURIComponent(prompt)}?width=${POLLINATIONS_CONFIG.PARAMS.width}&height=${POLLINATIONS_CONFIG.PARAMS.height}&model=${POLLINATIONS_CONFIG.PARAMS.model}&enhance=${POLLINATIONS_CONFIG.PARAMS.enhance}&nologo=true&private=true`;
  return url;
};

export const callHuggingFaceAPI = async (model, data) => {
  const response = await fetch(`${HUGGING_FACE_CONFIG.API_URL}/${model}`, {
    headers: {
      Authorization: `Bearer ${HUGGING_FACE_CONFIG.API_TOKEN}`,
      'Content-Type': 'application/json',
    },
    method: 'POST',
    body: JSON.stringify(data),
  });
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  return await response.json();
};
