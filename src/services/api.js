
import axios from 'axios'

// ================================
// API CONFIGURATION
// ================================

const API_BASE_URL = 'https://shop.shahedislam.xyz/api'
const STORAGE_BASE_URL = 'https://shop.shahedislam.xyz/storage/'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  timeout: 30000,
})

// ================================
// REQUEST INTERCEPTOR
// ================================

api.interceptors.request.use(
  config => {
    return config
  },
  error => Promise.reject(error)
)

// ================================
// RESPONSE INTERCEPTOR
// ================================

api.interceptors.response.use(
  response => response,
  error => {
    console.error(
      'API Error:',
      error.response?.data || error.message
    )

    return Promise.reject(error)
  }
)

// ================================
// IMAGE URL HELPER
// ================================

export function getImageUrl(image) {
  if (!image) return ''

  // Already a complete URL
  if (image.startsWith('http://') || image.startsWith('https://')) {
    return image
      .replace('http://localhost/', 'https://shop.shahedislam.xyz/')
      .replace('http://127.0.0.1:8000/', 'https://shop.shahedislam.xyz/')
  }

  // Remove leading slash
  const cleanPath = image.replace(/^\/+/, '')

  // Avoid duplicate storage path
  const finalPath = cleanPath.startsWith('storage/')
    ? cleanPath.replace(/^storage\//, '')
    : cleanPath

  return `${STORAGE_BASE_URL}${finalPath}`
}

// ================================
// BANNER API
// ================================

export const bannerAPI = {
  getAll() {
    return api.get('/public/banners')
  },
}

// ================================
// CATEGORY API
// ================================

export const categoryAPI = {
  getAll() {
    return api.get('/storefront/categories')
  },
}

// ================================
// PRODUCT API
// ================================

export const productAPI = {
  getAll(params = {}) {
    return api.get('/storefront/products', { params })
  },

  getById(id) {
    return api.get(`/storefront/products/${id}`)
  },
}

// ================================
// EXPORT
// ================================

export default api
