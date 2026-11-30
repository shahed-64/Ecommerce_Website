
<template>
  <div class="shop-page">
    <HeaderView
      :cart-count="cartCount"
      :cart-total="cartTotal"
    />

    <!-- HEADER BANNER FROM BACKEND -->
    <section
      v-if="headerBanner"
      class="shop-hero"
      :style="{
        backgroundImage: `linear-gradient(rgba(25, 20, 17, .72), rgba(25, 20, 17, .72)), url('${getBannerImage(headerBanner.image)}')`
      }"
    >
      <div class="shop-hero-content">
        <h1>{{ headerBanner.title }}</h1>

        <p v-if="headerBanner.description">
          {{ headerBanner.description }}
        </p>

        <a
          v-if="headerBanner.button_link"
          :href="headerBanner.button_link"
          class="banner-button"
        >
          {{ headerBanner.button_text || 'Explore Now' }}
          <i class="bi bi-arrow-right"></i>
        </a>

        <div class="hero-breadcrumb">
          <RouterLink to="/">Home</RouterLink>
          <i class="bi bi-chevron-right"></i>
          <span>Shop</span>
        </div>
      </div>
    </section>

    <!-- SHOP CONTENT -->
    <main class="shop-container">
      <div class="shop-heading">
        <div>
          <span class="section-eyebrow">OUR COLLECTION</span>
          <h2>Shop All Products</h2>
          <p>Find something beautiful for every occasion.</p>
        </div>

        <div class="product-count">
          <strong>{{ totalProducts }}</strong> Products
        </div>
      </div>

      <!-- FILTER TOOLBAR -->
      <div class="shop-toolbar">
        <div class="category-filters">
          <button
            v-for="category in categories"
            :key="category"
            :class="{ active: selectedCategory === category }"
            @click="selectCategory(category)"
          >
            {{ category }}
          </button>
        </div>

        <div class="sort-box">
          <i class="bi bi-sort-down"></i>
          <select v-model="sortBy">
            <option value="default">Sort by: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      <!-- ACTIVE SEARCH -->
      <div v-if="searchQuery.trim()" class="search-result-info">
        Search results for:
        <strong>"{{ searchQuery }}"</strong>
        <button @click="clearSearch" aria-label="Clear search">
          <i class="bi bi-x-circle"></i>
          Clear Search
        </button>
      </div>

      <!-- LOADING -->
      <div v-if="isLoading" class="loading-products">
        <div class="loading-spinner"></div>
        <p>Loading products...</p>
      </div>

      <!-- API ERROR -->
      <div v-else-if="apiError" class="empty-products">
        <i class="bi bi-exclamation-circle"></i>
        <h3>Unable to load products</h3>
        <p>{{ apiError }}</p>
        <button @click="fetchProducts">Try Again</button>
      </div>

      <!-- PRODUCT GRID -->
      <div v-else-if="filteredProducts.length" class="product-grid">
        <article
          v-for="product in filteredProducts"
          :key="product.id"
          class="product-card"
        >
          <div class="product-image">
            <RouterLink :to="`/product/${product.id}`">
              <img
                :src="product.image"
                :alt="product.name"
                @error="handleImageError"
              />
            </RouterLink>

            <button
              class="quick-view"
              @click="router.push(`/product/${product.id}`)"
              aria-label="View product"
            >
              <i class="bi bi-eye"></i>
            </button>

            <button
              class="add-cart-btn"
              :disabled="!product.is_available"
              @click="handleCardAdd(product)"
            >
              <i class="bi bi-bag-plus"></i>
              {{ product.is_available ? 'Add to Cart' : 'Out of Stock' }}
            </button>
          </div>

          <div class="product-info">
            <span class="product-category">
              {{ product.category }}
            </span>

            <RouterLink
              :to="`/product/${product.id}`"
              class="product-name"
            >
              {{ product.name }}
            </RouterLink>

            <div class="product-price">
              <strong>
                ৳{{ Number(product.price).toLocaleString('en-BD') }}
              </strong>

              <del v-if="product.oldPrice">
                ৳{{ Number(product.oldPrice).toLocaleString('en-BD') }}
              </del>

              <span v-if="product.discount">
                -{{ product.discount }}%
              </span>
            </div>
          </div>
        </article>
      </div>

      <!-- EMPTY -->
      <div v-else class="empty-products">
        <i class="bi bi-search"></i>
        <h3>No products found</h3>

        <p v-if="searchQuery.trim()">
          No products match "{{ searchQuery }}".
          Try another search term.
        </p>

        <p v-else>
          No products are available in this category.
        </p>

        <button @click="resetFilters">View All Products</button>
      </div>
    </main>

    <!-- FOOTER BANNER FROM BACKEND -->
    <section
      v-if="footerBanner"
      class="shop-footer-banner"
      :style="{
        backgroundImage: `linear-gradient(rgba(25, 20, 17, .72), rgba(25, 20, 17, .72)), url('${getBannerImage(footerBanner.image)}')`
      }"
    >
      <div class="shop-footer-banner-content">
        <h2>{{ footerBanner.title }}</h2>

        <p v-if="footerBanner.description">
          {{ footerBanner.description }}
        </p>

        <a
          v-if="footerBanner.button_link"
          :href="footerBanner.button_link"
          class="banner-button"
        >
          {{ footerBanner.button_text || 'Explore Now' }}
          <i class="bi bi-arrow-right"></i>
        </a>
      </div>
    </section>

    <!-- VARIANT QUICK VIEW MODAL -->
    <Transition name="quick-modal">
      <div
        v-if="selectedProduct"
        class="quick-modal-overlay"
        @click.self="closeQuickView"
      >
        <div class="quick-modal">
          <button
            class="quick-modal-close"
            @click="closeQuickView"
            aria-label="Close"
          >
            <i class="bi bi-x-lg"></i>
          </button>

          <div v-if="quickViewLoading" class="quick-modal-loading">
            <div class="loading-spinner"></div>
            <p>Loading product...</p>
          </div>

          <div v-else class="quick-modal-content">
            <!-- PRODUCT IMAGE -->
            <div class="quick-modal-image">
              <img
                :src="selectedProduct.image"
                :alt="selectedProduct.name"
                @error="handleImageError"
              />
            </div>

            <!-- PRODUCT DETAILS -->
            <div class="quick-modal-details">
              <span class="quick-modal-category">
                {{ selectedProduct.category }}
              </span>

              <h2>{{ selectedProduct.name }}</h2>

              <div class="quick-modal-price">
                <strong>
                  ৳{{ Number(quickFinalPrice).toLocaleString('en-BD') }}
                </strong>

                <del v-if="quickDiscount > 0">
                  ৳{{ Number(quickBasePrice).toLocaleString('en-BD') }}
                </del>

                <span v-if="quickDiscountPercentage > 0">
                  -{{ quickDiscountPercentage }}%
                </span>
              </div>

              <p
                v-if="selectedProduct.description"
                class="quick-modal-description"
              >
                {{ selectedProduct.description }}
              </p>

              <!-- COLOR SELECTION -->
              <div
                v-if="quickViewColors.length"
                class="variant-group"
              >
                <div class="variant-heading">
                  **Color:**
                  <span>{{ selectedColor }}</span>
                </div>

                <div class="variant-options">
                  <button
                    v-for="color in quickViewColors"
                    :key="color"
                    class="color-option"
                    :class="{
                      active: selectedColor === color
                    }"
                    @click="selectQuickColor(color)"
                    :title="color"
                  >
                    <span
                      class="color-circle"
                      :style="{ backgroundColor: getColorCode(color) }"
                    ></span>
                    {{ color }}
                  </button>
                </div>
              </div>

              <!-- SIZE SELECTION -->
              <div
                v-if="quickViewSizes.length"
                class="variant-group"
              >
                <div class="variant-heading">
                  **Size:**
                  <span>{{ selectedSize }}</span>
                </div>

                <div class="variant-options">
                  <button
                    v-for="size in quickViewSizes"
                    :key="size"
                    class="size-option"
                    :class="{
                      active: selectedSize === size
                    }"
                    @click="selectQuickSize(size)"
                  >
                    {{ size }}
                  </button>
                </div>
              </div>

              <div
                v-if="quickViewVariants.length && !selectedVariant"
                class="variant-warning"
              >
                Please select an available variant.
              </div>

              <!-- QUANTITY -->
              <div class="quick-quantity">
                <span>Quantity</span>

                <div class="quantity-control">
                  <button
                    @click="quantity = Math.max(1, quantity - 1)"
                    :disabled="quantity <= 1"
                  >
                    <i class="bi bi-dash"></i>
                  </button>

                  <span>{{ quantity }}</span>

                  <button @click="quantity++">
                    <i class="bi bi-plus"></i>
                  </button>
                </div>
              </div>

              <!-- ADD TO CART -->
              <button
                class="quick-add-btn"
                :disabled="!quickCanPurchase"
                @click="addSelectedProductToCart"
              >
                <i class="bi bi-bag-plus"></i>
                Add to Cart
              </button>

              <RouterLink
                :to="`/product/${selectedProduct.id}`"
                class="quick-details-link"
                @click="closeQuickView"
              >
                View Full Details
                <i class="bi bi-arrow-right"></i>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- ADD TO CART NOTIFICATION -->
    <Transition name="toast">
      <div v-if="showToast" class="shop-toast">
        <i class="bi bi-check-circle-fill"></i>
        {{ toastMessage }}
      </div>
    </Transition>

    <FooterView />
  </div>
</template>

<script setup>
import {
  ref,
  computed,
  onMounted,
  onUnmounted,
  watch
} from 'vue'

import {
  useRouter,
  useRoute,
  RouterLink
} from 'vue-router'

import HeaderView from '../components/HeaderView.vue'
import FooterView from '../components/FooterView.vue'
import { useCart } from '../stores/cart'

import api, {
  getImageUrl,
  productAPI
} from '../services/api'

const router = useRouter()
const route = useRoute()

const {
  cartCount,
  cartTotal,
  addToCart
} = useCart()

// ======================================
// BANNERS
// ======================================

const headerBanner = ref(null)
const footerBanner = ref(null)

function getBannerImage(image) {
  return getImageUrl(image)
}

async function fetchBanners() {
  try {
    const response = await api.get('/public/banners', {
      params: {
        page: 'shop'
      }
    })

    const result = response.data

    const banners = Array.isArray(result)
      ? result
      : Array.isArray(result.data)
        ? result.data
        : Array.isArray(result.banners)
          ? result.banners
          : Array.isArray(result.data?.banners)
            ? result.data.banners
            : []

    headerBanner.value =
      banners.find(banner =>
        String(banner.position).toLowerCase() === 'header' &&
        String(banner.status).toLowerCase() === 'active'
      ) || null

    footerBanner.value =
      banners.find(banner =>
        String(banner.position).toLowerCase() === 'footer' &&
        String(banner.status).toLowerCase() === 'active'
      ) || null

  } catch (error) {
    console.error(
      'Banner API Error:',
      error.response?.data || error.message
    )

    headerBanner.value = null
    footerBanner.value = null
  }
}

// ======================================
// CATEGORIES
// ======================================

const categories = ref(['All'])
const categoryItems = ref([])

const selectedCategory = ref(
  typeof route.query.category === 'string'
    ? route.query.category
    : 'All'
)

async function fetchCategories() {
  try {
    const response = await api.get('/storefront/categories')

    const result = response.data

    const rows = Array.isArray(result)
      ? result
      : Array.isArray(result.data)
        ? result.data
        : []

    categoryItems.value = rows

    categories.value = [
      'All',
      ...categoryItems.value.map(category => category.name)
    ]

    if (!categories.value.includes(selectedCategory.value)) {
      selectedCategory.value = 'All'
    }

  } catch (error) {
    console.error(
      'Category API Error:',
      error.response?.data || error.message
    )

    categories.value = ['All']
    categoryItems.value = []
  }
}

// ======================================
// PRODUCTS AND FILTERS
// ======================================

const products = ref([])
const totalProducts = ref(0)

const isLoading = ref(false)
const apiError = ref('')

const sortBy = ref('default')

const searchQuery = ref(
  typeof route.query.search === 'string'
    ? route.query.search
    : ''
)

let productRequestId = 0

async function fetchProducts() {
  const requestId = ++productRequestId

  isLoading.value = true
  apiError.value = ''

  try {
    const sortMap = {
      default: 'latest',
      low: 'price_low',
      high: 'price_high',
      name: 'name'
    }

    const params = {
      per_page: 100,
      sort: sortMap[sortBy.value] || 'latest'
    }

    if (selectedCategory.value !== 'All') {
      const selected = categoryItems.value.find(
        category => category.name === selectedCategory.value
      )

      if (selected) {
        params.category_id = selected.id
      }
    }

    const keyword = searchQuery.value.trim()

    if (keyword) {
      params.search = keyword
    }

    console.log('Product API Request:', params)

    const response = await api.get(
      '/storefront/products',
      { params }
    )

    if (requestId !== productRequestId) return

    const result = response.data

    console.log('Shop Products API Response:', result)

    const productData = Array.isArray(result)
      ? result
      : Array.isArray(result.data)
        ? result.data
        : Array.isArray(result.data?.data)
          ? result.data.data
          : []

    products.value = productData.map(product => {
      const basePrice = Number(product.sale_price) || 0
      const discountAmount = Number(product.discount) || 0

      const price = Math.max(0, basePrice - discountAmount)

      return {
        id: product.id,
        name: product.name,
        category: product.category?.name || 'General',

        price,
        oldPrice: discountAmount > 0 ? basePrice : null,
        discountAmount,

        discount: discountAmount > 0 && basePrice > 0
          ? Math.round((discountAmount / basePrice) * 100)
          : 0,

        image: getImageUrl(product.image_url || product.image),
        is_available: product.is_available,
        description: product.description || '',
        sku: product.sku || '',
        backendData: product
      }
    })

    totalProducts.value =
      result.total ??
      result.data?.total ??
      products.value.length

  } catch (error) {
    if (requestId !== productRequestId) return

    console.error(
      'Product API Error:',
      error.response?.data || error.message
    )

    apiError.value =
      error.response?.data?.message ||
      error.message ||
      'Unable to retrieve products from the server.'

    products.value = []
    totalProducts.value = 0

  } finally {
    if (requestId === productRequestId) {
      isLoading.value = false
    }
  }
}

// ======================================
// FILTERED PRODUCTS
// ======================================

const filteredProducts = computed(() => {
  return products.value
})

// ======================================
// CATEGORY FILTER
// ======================================

function selectCategory(category) {
  selectedCategory.value = category

  router.replace({
    path: '/shop',
    query: {
      ...(searchQuery.value.trim()
        ? { search: searchQuery.value.trim() }
        : {}),
      ...(category !== 'All'
        ? { category }
        : {})
    }
  })
}

// ======================================
// URL CATEGORY SYNC
// ======================================

watch(
  () => route.query.category,
  newCategory => {
    const category =
      typeof newCategory === 'string' &&
      categories.value.includes(newCategory)
        ? newCategory
        : 'All'

    if (selectedCategory.value !== category) {
      selectedCategory.value = category
    }
  }
)

// ======================================
// URL SEARCH SYNC
// ======================================

watch(
  () => route.query.search,
  (newSearch) => {
    searchQuery.value = newSearch || ''
    fetchProducts()
  },
  { immediate: false }
)

// ======================================
// FETCH WHEN FILTERS CHANGE
// ======================================

watch(
  [selectedCategory, searchQuery, sortBy],
  () => {
    fetchProducts()
  }
)

// ======================================
// CART TOAST
// ======================================

const showToast = ref(false)
const toastMessage = ref('')
let toastTimer = null

function showCartToast(productName) {
  toastMessage.value = `${productName} added to cart!`
  showToast.value = true

  clearTimeout(toastTimer)

  toastTimer = setTimeout(() => {
    showToast.value = false
  }, 2500)
}

// ======================================
// VARIANT QUICK VIEW STATE
// ======================================

const selectedProduct = ref(null)
const quickViewLoading = ref(false)

const selectedColor = ref('')
const selectedSize = ref('')
const quantity = ref(1)

// ======================================
// FETCH FULL PRODUCT DETAILS
// ======================================

async function fetchFullProduct(product) {
  try {
    const response = await productAPI.getById(product.id)

    const result = response.data
    const data = result.data || result

    const basePrice = Number(data.sale_price ?? data.salePrice ?? product.price) || 0
    const discountAmount = Number(data.discount ?? data.discountAmount ?? 0) || 0

    return {
      ...data,

      id: data.id || product.id,
      name: data.name || product.name,
      category: data.category?.name || product.category,

      image: getImageUrl(
        data.image_url ||
        data.image ||
        product.backendData?.image_url ||
        product.backendData?.image
      ),

      description: data.description || '',
      sku: data.sku || '',

      salePrice: basePrice,
      discountAmount,

      price: Math.max(0, basePrice - discountAmount),

      is_available: data.is_available,

      variants: Array.isArray(data.variants)
        ? data.variants
        : []
    }

  } catch (error) {
    console.error(
      'Quick View Product API Error:',
      error.response?.data || error.message
    )

    throw error
  }
}

// ======================================
// VARIANT COMPUTED VALUES
// ======================================

const quickViewVariants = computed(() => {
  if (!selectedProduct.value) return []

  return (selectedProduct.value.variants || []).filter(
    variant => variant.is_available
  )
})

const quickViewColors = computed(() => {
  const colors = quickViewVariants.value
    .map(variant => variant.color)
    .filter(Boolean)

  return [...new Set(colors)]
})

const quickViewSizes = computed(() => {
  let variants = quickViewVariants.value

  if (selectedColor.value) {
    variants = variants.filter(
      variant => variant.color === selectedColor.value
    )
  }

  const sizes = variants
    .map(variant => variant.size)
    .filter(Boolean)

  return [...new Set(sizes)]
})

const selectedVariant = computed(() => {
  if (!quickViewVariants.value.length) return null

  return quickViewVariants.value.find(variant => {
    const colorMatches = !variant.color ||
      variant.color === selectedColor.value

    const sizeMatches = !variant.size ||
      variant.size === selectedSize.value

    return colorMatches && sizeMatches
  }) || null
})

// ======================================
// SELECTED VARIANT PRICE
// ======================================

const quickBasePrice = computed(() => {
  if (selectedVariant.value) {
    return Number(
      selectedVariant.value.sale_price ??
      selectedProduct.value?.salePrice ??
      0
    )
  }

  return Number(selectedProduct.value?.salePrice || 0)
})

const quickDiscount = computed(() => {
  if (selectedVariant.value) {
    const variantDiscount = Number(
      selectedVariant.value.discount || 0
    )

    if (variantDiscount > 0) {
      return variantDiscount
    }
  }

  return Number(selectedProduct.value?.discountAmount || 0)
})

const quickFinalPrice = computed(() => {
  return Math.max(
    0,
    quickBasePrice.value - quickDiscount.value
  )
})

const quickDiscountPercentage = computed(() => {
  if (quickBasePrice.value <= 0 || quickDiscount.value <= 0) {
    return 0
  }

  return Math.round(
    (quickDiscount.value / quickBasePrice.value) * 100
  )
})

// ======================================
// PRODUCT PURCHASE VALIDATION
// ======================================

const quickCanPurchase = computed(() => {
  if (!selectedProduct.value) return false

  if (selectedProduct.value.is_available === false) {
    return false
  }

  if (quickViewVariants.value.length) {
    if (!selectedVariant.value) return false
  }

  return true
})

// ======================================
// COLOR CODE
// ======================================

function getColorCode(color) {
  const colorMap = {
    black: '#000000',
    white: '#ffffff',
    red: '#e53935',
    blue: '#2196f3',
    navy: '#001f3f',
    green: '#2e7d32',
    maroon: '#800000',
    pink: '#ec407a',
    yellow: '#fdd835',
    purple: '#8e24aa',
    brown: '#795548',
    grey: '#9e9e9e',
    gray: '#9e9e9e',
    orange: '#fb8c00'
  }

  return colorMap[String(color).toLowerCase()] || color
}

// ======================================
// OPEN QUICK VIEW
// ======================================

async function openQuickView(product) {
  selectedProduct.value = {
    ...product
  }

  selectedColor.value = ''
  selectedSize.value = ''
  quantity.value = 1

  quickViewLoading.value = true
  document.body.style.overflow = 'hidden'

  try {
    const fullProduct = await fetchFullProduct(product)

    // Ignore if modal was closed while API was loading
    if (!selectedProduct.value) return

    selectedProduct.value = fullProduct

    if (quickViewVariants.value.length) {
      const firstVariant = quickViewVariants.value[0]

      selectedColor.value = firstVariant.color || ''
      selectedSize.value = firstVariant.size || ''
    }

  } catch (error) {
    closeQuickView()

    toastMessage.value = 'Unable to load product details.'
    showToast.value = true

    clearTimeout(toastTimer)

    toastTimer = setTimeout(() => {
      showToast.value = false
    }, 2500)

  } finally {
    quickViewLoading.value = false
  }
}

// ======================================
// CLOSE QUICK VIEW
// ======================================

function closeQuickView() {
  selectedProduct.value = null
  selectedColor.value = ''
  selectedSize.value = ''
  quantity.value = 1

  document.body.style.overflow = ''
}

// ======================================
// SELECT COLOR
// ======================================

function selectQuickColor(color) {
  selectedColor.value = color

  const availableSizes = quickViewVariants.value
    .filter(variant => variant.color === color)
    .map(variant => variant.size)
    .filter(Boolean)

  if (
    selectedSize.value &&
    !availableSizes.includes(selectedSize.value)
  ) {
    selectedSize.value = availableSizes[0] || ''
  }

  if (!selectedSize.value && availableSizes.length) {
    selectedSize.value = availableSizes[0]
  }
}

// ======================================
// SELECT SIZE
// ======================================

function selectQuickSize(size) {
  selectedSize.value = size
}

// ======================================
// CARD ADD TO CART
// ======================================

async function handleCardAdd(product) {
  if (!product.is_available) return

  const backendProduct = product.backendData || {}

  const hasVariants =
    Array.isArray(backendProduct.variants) &&
    backendProduct.variants.length > 0

  if (hasVariants) {
    await openQuickView(product)
    return
  }

  addProductToCart(product, 1)
}

// ======================================
// ADD PRODUCT TO CART
// ======================================

function addProductToCart(product, itemQuantity = 1) {
  const basePrice = Number(
    product.salePrice ??
    product.price ??
    0
  )

  const discountAmount = Number(
    product.discountAmount ?? 0
  )

  const cartProduct = {
    id: product.id,
    name: product.name,
    category: product.category || 'General',
    image: product.image,

    price: Math.max(0, basePrice - discountAmount),

    sku: product.sku || '',
    variant_id: null,
    selectedColor: '',
    selectedSize: ''
  }

  addToCart(cartProduct, itemQuantity)

  showCartToast(product.name)
}

// ======================================
// ADD SELECTED VARIANT TO CART
// ======================================

function addSelectedProductToCart() {
  if (!quickCanPurchase.value || !selectedProduct.value) {
    return
  }

  const product = selectedProduct.value

  if (quickViewVariants.value.length && !selectedVariant.value) {
    return
  }

  const variant = selectedVariant.value

  const cartProduct = {
    id: product.id,
    variant_id: variant?.id || null,

    name: product.name,
    category: product.category || 'General',
    image: product.image,

    price: quickFinalPrice.value,

    selectedColor: variant?.color || '',
    selectedSize: variant?.size || '',

    sku: variant?.sku || product.sku || ''
  }

  addToCart(cartProduct, quantity.value)

  showCartToast(product.name)

  closeQuickView()
}

// ======================================
// SEARCH EVENT
// ======================================

function handleProductSearch(event) {
  const keyword = event.detail || ''

  searchQuery.value = keyword
  selectedCategory.value = 'All'

  router.replace({
    path: '/shop',
    query: keyword.trim()
      ? { search: keyword.trim() }
      : {}
  })
}

function clearSearch() {
  searchQuery.value = ''

  router.replace({
    path: '/shop',
    query: selectedCategory.value !== 'All'
      ? { category: selectedCategory.value }
      : {}
  })
}

// ======================================
// RESET FILTERS
// ======================================

function resetFilters() {
  selectedCategory.value = 'All'
  searchQuery.value = ''
  sortBy.value = 'default'

  router.replace({
    path: '/shop',
    query: {}
  })
}

// ======================================
// IMAGE ERROR
// ======================================

function handleImageError(event) {
  console.error('Product image failed:', event.target.src)
  event.target.style.display = 'none'
}

// ======================================
// LIFECYCLE
// ======================================

onMounted(async () => {
  await fetchBanners()
  await fetchCategories()

  await fetchProducts()

  window.addEventListener(
    'product-search',
    handleProductSearch
  )
})

onUnmounted(() => {
  window.removeEventListener(
    'product-search',
    handleProductSearch
  )

  productRequestId++

  clearTimeout(toastTimer)

  document.body.style.overflow = ''
})
</script>

<style scoped>
.shop-page {
  width: 100%;
  min-height: 100vh;
  background: #fff;
  overflow-x: hidden;
}

/* HERO BANNER */
.shop-hero {
  min-height: 310px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 55px 20px;
  color: #fff;
  background-position: center 45%;
  background-size: cover;
  background-repeat: no-repeat;
}

.shop-hero-content {
  max-width: 700px;
}

.shop-hero h1 {
  font-family: Georgia, serif;
  font-size: clamp(40px, 6vw, 64px);
  font-weight: 500;
  margin: 15px 0;
  color: #fff;
}

.shop-hero p {
  color: #eee;
  font-size: 15px;
  line-height: 1.7;
  max-width: 700px;
  margin: 0 auto;
}

.banner-button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 22px;
  padding: 13px 25px;
  background: #d7b47b;
  color: #211c18;
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  transition: .3s;
}

.banner-button:hover {
  background: #fff;
  color: #29231f;
}

.hero-breadcrumb {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  margin-top: 22px;
  font-size: 13px;
  color: #d7b47b;
}

.hero-breadcrumb a {
  color: #fff;
  text-decoration: none;
}

/* MAIN */
.shop-container {
  max-width: 1320px;
  margin: auto;
  padding: 65px 25px 85px;
}

.shop-heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  margin-bottom: 35px;
}

.shop-heading h2 {
  font-family: Georgia, serif;
  font-size: 38px;
  color: #25211e;
  margin: 10px 0;
}

.shop-heading p {
  color: #888;
  font-size: 14px;
  margin: 0;
}

.product-count {
  color: #888;
  font-size: 14px;
  padding-bottom: 5px;
}

.product-count strong {
  color: #a27b45;
}

/* TOOLBAR */
.shop-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
  padding: 17px 0;
  border-top: 1px solid #eee;
  border-bottom: 1px solid #eee;
}

.category-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
}

.category-filters button {
  border: 1px solid #e8e2da;
  background: #fff;
  color: #666;
  padding: 9px 17px;
  border-radius: 3px;
  font-size: 12px;
  cursor: pointer;
  transition: .25s;
}

.category-filters button:hover,
.category-filters button.active {
  background: #29231f;
  border-color: #29231f;
  color: #fff;
}

.sort-box {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #a27b45;
  white-space: nowrap;
}

.sort-box select {
  border: 0;
  outline: none;
  background: transparent;
  color: #555;
  font-size: 13px;
  cursor: pointer;
}

/* SEARCH INFO */
.search-result-info {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  margin-bottom: 22px;
  color: #777;
  font-size: 14px;
}

.search-result-info strong {
  color: #29231f;
}

.search-result-info button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-left: 10px;
  border: 0;
  background: transparent;
  color: #a27b45;
  cursor: pointer;
  font-size: 13px;
}

/* LOADING */
.loading-products {
  text-align: center;
  padding: 75px 15px;
  color: #888;
}

.loading-spinner {
  width: 38px;
  height: 38px;
  margin: 0 auto 15px;
  border: 3px solid #eee;
  border-top-color: #a27b45;
  border-radius: 50%;
  animation: spin .8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* PRODUCT GRID */
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 35px 22px;
}

.product-card {
  min-width: 0;
  background: #fff;
}

.product-image {
  position: relative;
  height: 340px;
  overflow: hidden;
  background: #f6f3ef;
}

.product-image > a {
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .6s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.09);
}

.quick-view {
  position: absolute;
  top: 13px;
  right: 13px;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background: #fff;
  color: #29231f;
  cursor: pointer;
  opacity: 0;
  transform: translateY(-5px);
  transition: .25s;
}

.product-card:hover .quick-view {
  opacity: 1;
  transform: translateY(0);
}

.add-cart-btn {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 13px;
  border: none;
  background: #29231f;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transform: translateY(100%);
  transition: .3s;
}

.add-cart-btn i {
  margin-right: 7px;
}

.product-card:hover .add-cart-btn {
  transform: translateY(0);
}

.add-cart-btn:disabled {
  background: #888;
  cursor: not-allowed;
}

/* PRODUCT INFO */
.product-info {
  padding: 16px 3px 0;
}

.product-category {
  color: #a27b45;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-weight: 700;
}

.product-name {
  display: block;
  margin: 8px 0;
  color: #29231f;
  font-family: Georgia, serif;
  font-size: 17px;
  text-decoration: none;
  transition: .2s;
}

.product-name:hover {
  color: #a27b45;
}

.product-price {
  display: flex;
  align-items: center;
  gap: 10px;
}

.product-price strong {
  color: #29231f;
  font-size: 16px;
}

.product-price del {
  color: #999;
  font-size: 13px;
}

.product-price span {
  color: #b44a3c;
  font-size: 12px;
  font-weight: 600;
}

/* EMPTY */
.empty-products {
  text-align: center;
  padding: 75px 15px;
  color: #777;
}

.empty-products > i {
  font-size: 42px;
  color: #c9a46a;
}

.empty-products h3 {
  color: #29231f;
  font-family: Georgia, serif;
  margin-top: 15px;
}

.empty-products button {
  margin-top: 15px;
  background: #29231f;
  color: #fff;
  border: 0;
  padding: 12px 24px;
  cursor: pointer;
}

/* FOOTER BANNER */
.shop-footer-banner {
  min-height: 270px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 50px 20px;
  color: #fff;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}

.shop-footer-banner-content {
  max-width: 750px;
}

.shop-footer-banner h2 {
  font-family: Georgia, serif;
  font-size: clamp(30px, 5vw, 46px);
  font-weight: 500;
  color: #fff;
  margin: 0 0 15px;
}

.shop-footer-banner p {
  color: #eee;
  font-size: 15px;
  line-height: 1.7;
  margin: 0;
}

/* ======================================
   VARIANT QUICK VIEW MODAL
====================================== */

.quick-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 10000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: rgba(0, 0, 0, .65);
  overflow-y: auto;
}

.quick-modal {
  position: relative;
  width: 100%;
  max-width: 900px;
  max-height: 90vh;
  overflow-y: auto;
  background: #fff;
  border-radius: 5px;
  box-shadow: 0 15px 60px rgba(0, 0, 0, .25);
}

.quick-modal-close {
  position: absolute;
  z-index: 2;
  top: 14px;
  right: 14px;
  width: 36px;
  height: 36px;
  display: flex;
  justify-content: center;
  align-items: center;
  border: none;
  border-radius: 50%;
  background: #fff;
  color: #29231f;
  cursor: pointer;
  box-shadow: 0 2px 10px rgba(0, 0, 0, .12);
}

.quick-modal-close:hover {
  background: #29231f;
  color: #fff;
}

.quick-modal-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 35px;
  padding: 35px;
}

.quick-modal-image {
  min-height: 420px;
  background: #f6f3ef;
  overflow: hidden;
}

.quick-modal-image img {
  width: 100%;
  height: 100%;
  min-height: 420px;
  object-fit: cover;
}

.quick-modal-details {
  padding: 15px 5px;
}

.quick-modal-category {
  color: #a27b45;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-weight: 700;
}

.quick-modal-details h2 {
  margin: 12px 0 15px;
  color: #29231f;
  font-family: Georgia, serif;
  font-size: 30px;
  font-weight: 500;
}

.quick-modal-price {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}

.quick-modal-price strong {
  color: #29231f;
  font-size: 23px;
}

.quick-modal-price del {
  color: #999;
  font-size: 15px;
}

.quick-modal-price span {
  padding: 4px 8px;
  background: #f9e8e5;
  color: #b44a3c;
  font-size: 12px;
  font-weight: 700;
}

.quick-modal-description {
  color: #777;
  font-size: 13px;
  line-height: 1.7;
  margin-bottom: 25px;
}

.variant-group {
  margin-bottom: 22px;
}

.variant-heading {
  margin-bottom: 12px;
  color: #29231f;
  font-size: 13px;
  font-weight: 700;
}

.variant-heading span {
  margin-left: 5px;
  color: #a27b45;
  font-weight: 400;
}

.variant-options {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
}

.color-option {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 10px;
  border: 1px solid #e8e2da;
  background: #fff;
  color: #555;
  font-size: 12px;
  cursor: pointer;
}

.color-option.active {
  border-color: #29231f;
  color: #29231f;
}

.color-circle {
  width: 15px;
  height: 15px;
  border: 1px solid #ddd;
  border-radius: 50%;
}

.size-option {
  min-width: 42px;
  height: 38px;
  padding: 0 12px;
  border: 1px solid #e8e2da;
  background: #fff;
  color: #555;
  font-size: 12px;
  cursor: pointer;
}

.size-option.active {
  background: #29231f;
  border-color: #29231f;
  color: #fff;
}

.variant-warning {
  margin: 10px 0;
  color: #b44a3c;
  font-size: 13px;
}

.quick-quantity {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 25px 0;
  color: #29231f;
  font-size: 13px;
  font-weight: 600;
}

.quantity-control {
  display: flex;
  align-items: center;
  border: 1px solid #e8e2da;
}

.quantity-control button {
  width: 35px;
  height: 35px;
  border: 0;
  background: #fff;
  color: #29231f;
  cursor: pointer;
}

.quantity-control button:disabled {
  color: #bbb;
  cursor: not-allowed;
}

.quantity-control span {
  min-width: 35px;
  text-align: center;
  color: #29231f;
}

.quick-add-btn {
  width: 100%;
  padding: 15px;
  border: none;
  background: #29231f;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: .25s;
}

.quick-add-btn:hover:not(:disabled) {
  background: #a27b45;
}

.quick-add-btn:disabled {
  background: #999;
  cursor: not-allowed;
}

.quick-add-btn i {
  margin-right: 8px;
}

.quick-details-link {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 17px;
  color: #a27b45;
  text-decoration: none;
  font-size: 13px;
}

.quick-details-link:hover {
  color: #29231f;
}

.quick-modal-loading {
  padding: 80px 20px;
  text-align: center;
  color: #777;
}

.quick-modal-enter-active,
.quick-modal-leave-active {
  transition: opacity .25s ease;
}

.quick-modal-enter-from,
.quick-modal-leave-to {
  opacity: 0;
}

/* TOAST */
.shop-toast {
  position: fixed;
  z-index: 10001;
  right: 25px;
  bottom: 25px;
  padding: 15px 22px;
  background: #252b25;
  color: #fff;
  border-radius: 5px;
  box-shadow: 0 8px 30px rgba(0,0,0,.2);
  font-size: 14px;
}

.shop-toast i {
  color: #7bd49a;
  margin-right: 8px;
}

.toast-enter-active,
.toast-leave-active {
  transition: all .3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(15px);
}

/* RESPONSIVE */
@media (max-width: 1000px) {
  .product-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .product-image {
    height: 310px;
  }

  .quick-modal-content {
    gap: 22px;
    padding: 25px;
  }
}

@media (max-width: 700px) {
  .shop-container {
    padding: 45px 16px 60px;
  }

  .shop-heading {
    align-items: start;
    flex-direction: column;
    gap: 12px;
  }

  .shop-heading h2 {
    font-size: 31px;
  }

  .shop-toolbar {
    align-items: flex-start;
    flex-direction: column;
  }

  .sort-box {
    align-self: flex-end;
  }

  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 13px;
  }

  .product-image {
    height: 245px;
  }

  .product-name {
    font-size: 15px;
  }

  .add-cart-btn {
    transform: translateY(0);
    padding: 10px 5px;
    font-size: 11px;
  }

  .quick-view {
    opacity: 1;
    transform: none;
  }

  .shop-hero {
    min-height: 260px;
    padding: 40px 18px;
  }

  .shop-hero h1 {
    font-size: 36px;
  }

  .shop-footer-banner {
    min-height: 230px;
    padding: 40px 18px;
  }

  .shop-footer-banner h2 {
    font-size: 30px;
  }

  .quick-modal-overlay {
    padding: 12px;
    align-items: flex-start;
  }

  .quick-modal {
    max-height: 95vh;
    margin: auto 0;
  }

  .quick-modal-content {
    grid-template-columns: 1fr;
    gap: 18px;
    padding: 18px;
  }

  .quick-modal-image,
  .quick-modal-image img {
    min-height: 260px;
    max-height: 320px;
  }

  .quick-modal-details {
    padding: 5px 0 10px;
  }

  .quick-modal-details h2 {
    font-size: 25px;
  }
}

@media (max-width: 380px) {
  .product-image {
    height: 205px;
  }

  .product-price {
    gap: 5px;
  }

  .product-price strong {
    font-size: 14px;
  }
}
</style>
