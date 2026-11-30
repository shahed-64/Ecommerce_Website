
<template>
  <section class="trending-section">
    <div class="section-container">

      <!-- SECTION HEADER -->
      <div class="section-header">
        <div>
          <span class="section-subtitle">OUR COLLECTION</span>
          <h2>Trending Products</h2>
          <p>Discover our most popular fashion collections</p>
        </div>

        <RouterLink to="/shop" class="view-all-btn">
          View All Products
          <i class="bi bi-arrow-right"></i>
        </RouterLink>
      </div>

      <!-- LOADING -->
      <div v-if="loading" class="status-message">
        <i class="bi bi-arrow-repeat"></i>
        Loading products...
      </div>

      <!-- ERROR -->
      <div v-else-if="error" class="status-message error-message">
        {{ error }}
        <button @click="fetchProducts">Try Again</button>
      </div>

      <!-- EMPTY -->
      <div v-else-if="products.length === 0" class="status-message">
        No products available right now.
      </div>

      <!-- PRODUCT GRID -->
      <div v-else class="product-grid">
        <div
          v-for="product in products"
          :key="product.id"
          class="product-card"
        >
          <div class="product-image-area">

            <span
              v-if="product.discount"
              class="discount-badge"
            >
              -{{ product.discount }}%
            </span>

            <button
              class="wishlist-btn"
              :class="{ active: wishlist.includes(product.id) }"
              @click="toggleWishlist(product)"
              aria-label="Add to wishlist"
            >
              <i
                :class="wishlist.includes(product.id)
                  ? 'bi bi-heart-fill'
                  : 'bi bi-heart'"
              ></i>
            </button>

            <RouterLink
              :to="`/product/${product.id}`"
              class="product-image-link"
            >
              <img
                :src="product.image || fallbackImage"
                :alt="product.name"
                class="product-image"
                loading="lazy"
              />
            </RouterLink>

            <div class="product-actions">
              <button
                @click="openQuickView(product)"
                aria-label="Quick view"
                title="Quick View"
              >
                <i class="bi bi-eye"></i>
              </button>

              <RouterLink
                :to="`/product/${product.id}`"
                aria-label="View product details"
                title="View Details"
              >
                <i class="bi bi-box-arrow-up-right"></i>
              </RouterLink>
            </div>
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

            <div
              v-if="product.reviews > 0"
              class="product-rating"
            >
              <span class="stars">
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-half"></i>
              </span>

              <span class="rating-count">
                ({{ product.reviews }})
              </span>
            </div>

            <div class="product-price">
              <strong>
                ৳{{ product.price.toLocaleString('en-BD') }}
              </strong>

              <del v-if="product.oldPrice">
                ৳{{ product.oldPrice.toLocaleString('en-BD') }}
              </del>
            </div>

            <button
              class="add-cart-btn"
              :disabled="product.is_available === false"
              @click="handleCardAdd(product)"
            >
              <i class="bi bi-bag-plus"></i>

              {{
                product.is_available === false
                  ? 'Unavailable'
                  : 'Add to Cart'
              }}
            </button>

          </div>
        </div>
      </div>
    </div>

    <!-- QUICK VIEW MODAL -->
    <div
      v-if="selectedProduct"
      class="quick-view-overlay"
      @click.self="closeQuickView"
    >
      <div class="quick-view-modal">

        <button
          class="modal-close"
          @click="closeQuickView"
          aria-label="Close"
        >
          <i class="bi bi-x-lg"></i>
        </button>

        <div class="quick-view-content">

          <!-- PRODUCT IMAGE -->
          <div class="quick-view-image">
            <img
              :src="selectedProduct.image || fallbackImage"
              :alt="selectedProduct.name"
            />
          </div>

          <!-- PRODUCT DETAILS -->
          <div class="quick-view-details">

            <span class="product-category">
              {{ selectedProduct.category }}
            </span>

            <h2>{{ selectedProduct.name }}</h2>

            <div
              v-if="selectedProduct.reviews > 0"
              class="product-rating"
            >
              <span class="stars">
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-half"></i>
              </span>

              <span class="rating-count">
                ({{ selectedProduct.reviews }} Reviews)
              </span>
            </div>

            <!-- PRICE -->
            <div class="quick-view-price">
              <strong>
                ৳{{ quickDisplayPrice.toLocaleString('en-BD') }}
              </strong>

              <del v-if="quickDisplayDiscount > 0">
                ৳{{ quickDisplayBasePrice.toLocaleString('en-BD') }}
              </del>
            </div>

            <p class="quick-description">
              {{ selectedProduct.description }}
            </p>

            <!-- LOADING OPTIONS -->
            <div v-if="quickViewLoading" class="variant-loading">
              <i class="bi bi-arrow-repeat"></i>
              Loading product options...
            </div>

            <template v-else>

              <!-- COLOR OPTIONS -->
              <div
                v-if="quickViewColors.length"
                class="quick-option-group"
              >
                <div class="quick-option-heading">
                  Select Color
                  <span>
                    {{ selectedColor || 'Choose a color' }}
                  </span>
                </div>

                <div class="quick-color-options">
                  <button
                    v-for="color in quickViewColors"
                    :key="color.name"
                    type="button"
                    :title="color.name"
                    :class="{
                      selected: selectedColor === color.name
                    }"
                    :style="{ background: color.value }"
                    @click="selectQuickColor(color.name)"
                  ></button>
                </div>
              </div>

              <!-- SIZE OPTIONS -->
              <div
                v-if="quickViewSizes.length"
                class="quick-option-group"
              >
                <div class="quick-option-heading">
                  Select Size
                  <span>
                    {{ selectedSize || 'Choose a size' }}
                  </span>
                </div>

                <div class="quick-size-options">
                  <button
                    v-for="size in quickViewSizes"
                    :key="size"
                    type="button"
                    :class="{
                      selected: selectedSize === size
                    }"
                    :disabled="!isQuickSizeAvailable(size)"
                    @click="selectQuickSize(size)"
                  >
                    {{ size }}
                  </button>
                </div>
              </div>

              <!-- VARIANT WARNING -->
              <div
                v-if="
                  selectedProduct.variants?.length &&
                  quickViewVariants.length === 0
                "
                class="quick-variant-warning"
              >
                This product currently has no available variants.
              </div>

              <div
                v-else-if="
                  quickViewVariants.length &&
                  !selectedVariant
                "
                class="quick-variant-warning"
              >
                Please select an available product option.
              </div>

              <!-- STOCK STATUS -->
              <div
                class="quick-stock-status"
                :class="{ 'out-of-stock': !quickCanPurchase }"
              >
                <i
                  :class="quickCanPurchase
                    ? 'bi bi-check-circle-fill'
                    : 'bi bi-x-circle-fill'"
                ></i>

                {{
                  quickCanPurchase
                    ? 'In Stock'
                    : 'Unavailable'
                }}
              </div>

            </template>

            <!-- QUANTITY -->
            <div class="quantity-selector">
              <span>Quantity:</span>

              <div class="quantity-control">
                <button
                  @click="decreaseQuantity"
                  :disabled="!quickCanPurchase"
                >
                  −
                </button>

                <span>{{ quantity }}</span>

                <button
                  @click="increaseQuantity"
                  :disabled="!quickCanPurchase"
                >
                  +
                </button>
              </div>
            </div>

            <!-- ADD TO CART -->
            <button
              class="quick-add-btn"
              :disabled="!quickCanPurchase || quickViewLoading"
              @click="addSelectedProductToCart"
            >
              <i class="bi bi-bag-plus"></i>

              {{
                quickCanPurchase
                  ? 'Add to Cart'
                  : 'Select Available Option'
              }}
            </button>

            <RouterLink
              :to="`/product/${selectedProduct.id}`"
              class="details-link"
              @click="closeQuickView"
            >
              View Full Details
              <i class="bi bi-arrow-right"></i>
            </RouterLink>

          </div>
        </div>
      </div>
    </div>

    <!-- CART MESSAGE -->
    <Transition name="toast">
      <div v-if="cartMessage" class="cart-toast">
        <i class="bi bi-check-circle-fill"></i>
        {{ cartMessage }}
      </div>
    </Transition>

  </section>
</template>

<script setup>
import {
  ref,
  computed,
  onMounted,
  onUnmounted
} from 'vue'

import { RouterLink } from 'vue-router'
import { productAPI, getImageUrl } from '../services/api'

const emit = defineEmits([
  'add-to-cart',
  'wishlist'
])

const fallbackImage = 'https://placehold.co/600x800?text=Product'

const wishlist = ref([])
const products = ref([])
const loading = ref(false)
const error = ref('')

const selectedProduct = ref(null)
const quantity = ref(1)
const cartMessage = ref('')

const quickViewLoading = ref(false)
const selectedColor = ref('')
const selectedSize = ref('')

let messageTimer = null
let requestVersion = 0

// ======================================
// LOAD PRODUCTS
// ======================================

async function fetchProducts() {
  loading.value = true
  error.value = ''

  try {
    const response = await productAPI.getAll({
      per_page: 8,
      sort: 'latest'
    })

    const result = response.data

    const productData = Array.isArray(result)
      ? result
      : Array.isArray(result.data)
        ? result.data
        : []

    products.value = productData.map(product => {
      const basePrice = Number(product.sale_price) || 0
      const discountAmount = Number(product.discount) || 0

      const price = Math.max(
        0,
        basePrice - discountAmount
      )

      const hasDiscount =
        discountAmount > 0 && basePrice > 0

      return {
        id: product.id,
        name: product.name,
        category: product.category?.name || 'General',

        price,
        oldPrice: hasDiscount ? basePrice : null,

        discount: hasDiscount
          ? Math.round((discountAmount / basePrice) * 100)
          : 0,

        discountAmount,

        reviews: Number(product.reviews_count) || 0,
        image: getImageUrl(
          product.image_url || product.image
        ),

        description: product.description || '',
        is_available: product.is_available,
        backendData: product
      }
    })

  } catch (err) {
    console.error('Trending Products Error:', err)
    error.value = 'Unable to load products. Please try again.'
  } finally {
    loading.value = false
  }
}

// ======================================
// WISHLIST
// ======================================

function toggleWishlist(product) {
  const index = wishlist.value.indexOf(product.id)

  if (index === -1) {
    wishlist.value.push(product.id)
    emit('wishlist', {
      product,
      added: true
    })
  } else {
    wishlist.value.splice(index, 1)
    emit('wishlist', {
      product,
      added: false
    })
  }
}

// ======================================
// FORMAT FULL PRODUCT
// ======================================

function formatFullProduct(data, cardProduct = null) {
  const basePrice = Number(data.sale_price) || 0
  const discountAmount = Number(data.discount) || 0

  const image = getImageUrl(
    data.image_url || data.image
  )

  const hasDiscount =
    discountAmount > 0 && basePrice > 0

  return {
    id: data.id,
    name: data.name,

    category:
      data.category?.name ||
      cardProduct?.category ||
      'General',

    price: Math.max(0, basePrice - discountAmount),

    oldPrice: hasDiscount ? basePrice : null,

    discountAmount,

    discount: hasDiscount
      ? Math.round((discountAmount / basePrice) * 100)
      : 0,

    reviews:
      Number(data.reviews_count) ||
      cardProduct?.reviews ||
      0,

    image: image || cardProduct?.image || fallbackImage,

    description: data.description || '',

    is_available: Boolean(data.is_available),

    sku: data.sku || '',
    salePrice: basePrice,

    variants: Array.isArray(data.variants)
      ? data.variants
      : [],

    backendData: data
  }
}

// ======================================
// FETCH FULL PRODUCT DATA
// ======================================

async function fetchFullProduct(product) {
  const response = await productAPI.getById(product.id)

  const result = response.data
  const data = result.data || result

  if (!data || !data.id) {
    throw new Error('Product data is invalid.')
  }

  return formatFullProduct(data, product)
}

// ======================================
// VARIANT LIST
// ======================================

const quickViewVariants = computed(() => {
  return (selectedProduct.value?.variants || []).filter(
    variant => variant.is_available
  )
})

// ======================================
// COLOR OPTIONS
// ======================================

const quickViewColors = computed(() => {
  const uniqueColors = [
    ...new Set(
      quickViewVariants.value
        .map(variant => variant.color)
        .filter(Boolean)
    )
  ]

  const colorMap = {
    black: '#242424',
    white: '#ffffff',
    red: '#e53935',
    blue: '#344d78',
    navy: '#172b4d',
    green: '#456b4c',
    maroon: '#7b1f32',
    pink: '#d58e9f',
    yellow: '#fbc02d',
    purple: '#7e57c2',
    brown: '#795548',
    grey: '#9e9e9e',
    gray: '#9e9e9e',
    orange: '#fb8c00'
  }

  return uniqueColors.map(name => ({
    name,
    value: colorMap[name.toLowerCase()] || name
  }))
})

// ======================================
// SIZE OPTIONS
// ======================================

const quickViewSizes = computed(() => {
  return [
    ...new Set(
      quickViewVariants.value
        .map(variant => variant.size)
        .filter(Boolean)
    )
  ]
})

// ======================================
// SELECTED VARIANT
// ======================================

const selectedVariant = computed(() => {
  if (!quickViewVariants.value.length) {
    return null
  }

  return quickViewVariants.value.find(variant => {
    const colorMatches = selectedColor.value
      ? variant.color === selectedColor.value
      : true

    const sizeMatches = selectedSize.value
      ? variant.size === selectedSize.value
      : true

    return colorMatches && sizeMatches
  }) || null
})

// ======================================
// VARIANT SELECTION
// ======================================

function isQuickSizeAvailable(size) {
  return quickViewVariants.value.some(variant => {
    const sizeMatches = variant.size === size

    const colorMatches = selectedColor.value
      ? variant.color === selectedColor.value
      : true

    return sizeMatches && colorMatches
  })
}

function selectQuickColor(color) {
  selectedColor.value = color

  const matchingVariants = quickViewVariants.value.filter(
    variant => variant.color === color
  )

  if (
    selectedSize.value &&
    !matchingVariants.some(
      variant => variant.size === selectedSize.value
    )
  ) {
    selectedSize.value = matchingVariants[0]?.size || ''
  }
}

function selectQuickSize(size) {
  if (isQuickSizeAvailable(size)) {
    selectedSize.value = size
  }
}

// ======================================
// VARIANT PRICE
// Same formula as Product Details
// ======================================

const quickDisplayBasePrice = computed(() => {
  if (selectedVariant.value) {
    return Number(
      selectedVariant.value.sale_price ??
      selectedProduct.value?.salePrice
    ) || 0
  }

  return Number(
    selectedProduct.value?.salePrice
  ) || 0
})

const quickDisplayDiscount = computed(() => {
  const variantDiscount = Number(
    selectedVariant.value?.discount || 0
  )

  const productDiscount = Number(
    selectedProduct.value?.discountAmount || 0
  )

  const discount = variantDiscount > 0
    ? variantDiscount
    : productDiscount

  return Math.min(
    quickDisplayBasePrice.value,
    Math.max(0, discount)
  )
})

const quickDisplayPrice = computed(() => {
  return Math.max(
    0,
    quickDisplayBasePrice.value -
    quickDisplayDiscount.value
  )
})

// ======================================
// PURCHASE AVAILABILITY
// ======================================

const quickCanPurchase = computed(() => {
  if (!selectedProduct.value?.is_available) {
    return false
  }

  if (quickViewLoading.value) {
    return false
  }

  if (quickViewVariants.value.length) {
    return Boolean(selectedVariant.value)
  }

  if (selectedProduct.value.variants?.length) {
    return false
  }

  return true
})

// ======================================
// INITIALIZE VARIANT
// ======================================

function initializeVariantSelection(product) {
  selectedColor.value = ''
  selectedSize.value = ''

  const availableVariants = (product.variants || []).filter(
    variant => variant.is_available
  )

  selectedColor.value =
    availableVariants[0]?.color || ''

  selectedSize.value =
    availableVariants[0]?.size || ''
}

// ======================================
// OPEN QUICK VIEW
// ======================================

async function openQuickView(product) {
  const currentRequest = ++requestVersion

  selectedProduct.value = {
    ...product,
    variants: []
  }

  quantity.value = 1
  selectedColor.value = ''
  selectedSize.value = ''

  quickViewLoading.value = true

  document.body.style.overflow = 'hidden'

  try {
    const fullProduct = await fetchFullProduct(product)

    if (
      currentRequest !== requestVersion ||
      !selectedProduct.value ||
      selectedProduct.value.id !== product.id
    ) {
      return
    }

    selectedProduct.value = fullProduct

    initializeVariantSelection(fullProduct)

  } catch (err) {
    console.error('Quick View Product Error:', err)

    if (currentRequest === requestVersion) {
      showMessage('Unable to load product options.')
      closeQuickView()
    }
  } finally {
    if (currentRequest === requestVersion) {
      quickViewLoading.value = false
    }
  }
}

// ======================================
// CLOSE QUICK VIEW
// ======================================

function closeQuickView() {
  requestVersion++

  selectedProduct.value = null
  selectedColor.value = ''
  selectedSize.value = ''
  quantity.value = 1

  quickViewLoading.value = false

  document.body.style.overflow = ''
}

// ======================================
// CARD ADD TO CART
// ======================================

async function handleCardAdd(product) {
  if (product.is_available === false) {
    showMessage('This product is currently unavailable.')
    return
  }

  try {
    const fullProduct = await fetchFullProduct(product)

    if (!fullProduct.is_available) {
      showMessage('This product is currently unavailable.')
      return
    }

    // If variants exist, open selection modal
    if (fullProduct.variants.length > 0) {
      selectedProduct.value = fullProduct

      quantity.value = 1

      initializeVariantSelection(fullProduct)

      document.body.style.overflow = 'hidden'

      return
    }

    // No variants: add directly
    addProductToCart(fullProduct, 1)

  } catch (err) {
    console.error('Add to Cart Product Error:', err)

    showMessage('Unable to load product. Please try again.')
  }
}

// ======================================
// QUANTITY
// ======================================

function increaseQuantity() {
  if (quickCanPurchase.value) {
    quantity.value++
  }
}

function decreaseQuantity() {
  if (quantity.value > 1) {
    quantity.value--
  }
}

// ======================================
// ADD PRODUCT TO CART
// ======================================

function addProductToCart(product, qty, variant = null) {
  const basePrice = variant
    ? Number(
        variant.sale_price ?? product.salePrice
      ) || 0
    : Number(product.salePrice ?? product.price) || 0

  const variantDiscount = Number(
    variant?.discount || 0
  )

  const productDiscount = Number(
    product.discountAmount || 0
  )

  const discount = variantDiscount > 0
    ? variantDiscount
    : productDiscount

  const finalPrice = Math.max(
    0,
    basePrice - Math.min(
      basePrice,
      Math.max(0, discount)
    )
  )

  const cartProduct = {
    id: product.id,

    variant_id: variant?.id || null,

    name: product.name,
    category: product.category,
    image: product.image || '',

    price: finalPrice,

    selectedColor: variant?.color || '',
    selectedSize: variant?.size || '',

    sku: variant?.sku || product.sku || ''
  }

  emit('add-to-cart', {
    product: cartProduct,
    quantity: qty
  })

  showMessage(`${product.name} added to cart`)
}

// ======================================
// QUICK VIEW ADD TO CART
// ======================================

function addSelectedProductToCart() {
  if (!quickCanPurchase.value || !selectedProduct.value) {
    showMessage('Please select an available product option.')
    return
  }

  addProductToCart(
    selectedProduct.value,
    quantity.value,
    selectedVariant.value
  )

  closeQuickView()
}

// ======================================
// CART MESSAGE
// ======================================

function showMessage(message) {
  cartMessage.value = message

  if (messageTimer) {
    clearTimeout(messageTimer)
  }

  messageTimer = setTimeout(() => {
    cartMessage.value = ''
  }, 2500)
}

// ======================================
// LIFECYCLE
// ======================================

onMounted(() => {
  fetchProducts()
})

onUnmounted(() => {
  document.body.style.overflow = ''

  if (messageTimer) {
    clearTimeout(messageTimer)
  }
})
</script>

<style scoped>
.trending-section {
  width: 100%;
  padding: 65px 4%;
  background: #fff;
}

.section-container {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
}

.section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 32px;
}

.section-subtitle {
  display: block;
  margin-bottom: 9px;
  color: #bd914c;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
}

.section-header h2 {
  margin: 0 0 8px;
  color: #222;
  font-size: 32px;
  font-weight: 700;
}

.section-header p {
  margin: 0;
  color: #777;
  font-size: 14px;
}

.view-all-btn {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 11px 18px;
  border: 1px solid #bd914c;
  border-radius: 4px;
  color: #a77c35;
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  transition: 0.3s;
}

.view-all-btn:hover {
  background: #bd914c;
  color: #fff;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 25px;
}

.product-card {
  min-width: 0;
  overflow: hidden;
  border: 1px solid #eee;
  background: #fff;
  transition: 0.3s ease;
}

.product-card:hover {
  border-color: #e1d0b1;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  transform: translateY(-5px);
}

.product-image-area {
  position: relative;
  overflow: hidden;
  background: #f7f5f2;
  aspect-ratio: 3 / 3.6;
}

.product-image-link {
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.product-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.product-card:hover .product-image {
  transform: scale(1.09);
}

.discount-badge {
  position: absolute;
  top: 13px;
  left: 13px;
  z-index: 2;
  padding: 6px 10px;
  background: #b84949;
  color: #fff;
  font-size: 11px;
  font-weight: 700;
}

.wishlist-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background: #fff;
  color: #555;
  font-size: 17px;
  cursor: pointer;
  transition: 0.3s;
}

.wishlist-btn:hover,
.wishlist-btn.active {
  background: #bd914c;
  color: #fff;
}

.product-actions {
  position: absolute;
  bottom: 15px;
  left: 50%;
  z-index: 2;
  display: flex;
  gap: 9px;
  opacity: 0;
  transform: translate(-50%, 15px);
  transition: 0.3s ease;
}

.product-card:hover .product-actions {
  opacity: 1;
  transform: translate(-50%, 0);
}

.product-actions button,
.product-actions a {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 39px;
  height: 39px;
  border: none;
  border-radius: 50%;
  background: #fff;
  color: #333;
  font-size: 16px;
  text-decoration: none;
  cursor: pointer;
  transition: 0.3s;
}

.product-actions button:hover,
.product-actions a:hover {
  background: #bd914c;
  color: #fff;
}

.product-info {
  padding: 17px 15px 18px;
}

.product-category {
  display: block;
  margin-bottom: 7px;
  color: #a77c35;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.product-name {
  display: block;
  min-height: 42px;
  margin-bottom: 8px;
  color: #252525;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  line-height: 1.5;
}

.product-name:hover {
  color: #bd914c;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 10px;
}

.stars {
  color: #e5a83c;
  font-size: 11px;
}

.rating-count {
  color: #888;
  font-size: 11px;
}

.product-price {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 14px;
}

.product-price strong {
  color: #222;
  font-size: 17px;
  font-weight: 700;
}

.product-price del {
  color: #999;
  font-size: 12px;
}

.add-cart-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  width: 100%;
  padding: 11px;
  border: 1px solid #bd914c;
  background: #fff;
  color: #a77c35;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

.add-cart-btn:hover {
  background: #bd914c;
  color: #fff;
}

.add-cart-btn:disabled,
.quick-add-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* LOADING / ERROR */

.status-message {
  padding: 45px 15px;
  color: #777;
  font-size: 14px;
  text-align: center;
}

.status-message i {
  margin-right: 7px;
  font-size: 18px;
}

.error-message {
  color: #b84949;
}

.error-message button {
  display: block;
  margin: 12px auto 0;
  padding: 9px 18px;
  border: 1px solid #bd914c;
  background: #fff;
  color: #a77c35;
  cursor: pointer;
}

/* QUICK VIEW */

.quick-view-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.65);
}

.quick-view-modal {
  position: relative;
  width: 100%;
  max-width: 900px;
  max-height: 90vh;
  overflow-y: auto;
  background: #fff;
}

.modal-close {
  position: absolute;
  top: 13px;
  right: 13px;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 37px;
  height: 37px;
  border: none;
  border-radius: 50%;
  background: #f3f3f3;
  color: #333;
  cursor: pointer;
}

.quick-view-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.quick-view-image {
  min-height: 450px;
  background: #f7f5f2;
}

.quick-view-image img {
  width: 100%;
  height: 100%;
  min-height: 450px;
  object-fit: cover;
}

.quick-view-details {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 45px 35px;
}

.quick-view-details h2 {
  margin-bottom: 14px;
  color: #222;
  font-size: 27px;
  font-weight: 700;
}

.quick-view-price {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 20px 0;
}

.quick-view-price strong {
  color: #222;
  font-size: 25px;
}

.quick-view-price del {
  color: #999;
  font-size: 15px;
}

.quick-description {
  margin-bottom: 25px;
  color: #777;
  font-size: 14px;
  line-height: 1.8;
}

/* VARIANT OPTIONS */

.variant-loading {
  padding: 15px 0;
  color: #a77c35;
  font-size: 13px;
}

.variant-loading i {
  margin-right: 7px;
}

.quick-option-group {
  padding: 15px 0;
  border-top: 1px solid #eee;
}

.quick-option-heading {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 13px;
  color: #333;
  font-size: 13px;
  font-weight: 700;
}

.quick-option-heading span {
  color: #a77c35;
  font-weight: 500;
}

.quick-color-options {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.quick-color-options button {
  width: 30px;
  height: 30px;
  border: 3px solid #fff;
  outline: 1px solid #ddd;
  border-radius: 50%;
  cursor: pointer;
}

.quick-color-options button.selected {
  outline: 2px solid #bd914c;
}

.quick-size-options {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
}

.quick-size-options button {
  min-width: 43px;
  height: 38px;
  padding: 0 10px;
  border: 1px solid #e5e0d9;
  background: #fff;
  color: #555;
  font-size: 12px;
  cursor: pointer;
  transition: 0.2s;
}

.quick-size-options button:hover,
.quick-size-options button.selected {
  border-color: #29231f;
  background: #29231f;
  color: #fff;
}

.quick-size-options button:disabled {
  opacity: 0.35;
  cursor: not-allowed;
  text-decoration: line-through;
}

.quick-variant-warning {
  margin: 10px 0;
  color: #b84949;
  font-size: 12px;
}

.quick-stock-status {
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 10px 0 15px;
  color: #42845a;
  font-size: 12px;
  font-weight: 600;
}

.quick-stock-status.out-of-stock {
  color: #b84949;
}

/* QUANTITY */

.quantity-selector {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 22px;
  color: #444;
  font-size: 14px;
  font-weight: 600;
}

.quantity-control {
  display: flex;
  align-items: center;
  border: 1px solid #ddd;
}

.quantity-control button {
  width: 35px;
  height: 34px;
  border: none;
  background: #f7f7f7;
  color: #333;
  font-size: 19px;
  cursor: pointer;
}

.quantity-control button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.quantity-control span {
  min-width: 38px;
  text-align: center;
}

.quick-add-btn {
  width: 100%;
  padding: 14px;
  border: none;
  background: #bd914c;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

.quick-add-btn:hover:not(:disabled) {
  background: #a77c35;
}

.details-link {
  display: inline-block;
  margin-top: 18px;
  color: #a77c35;
  font-size: 13px;
  font-weight: 600;
  text-align: center;
  text-decoration: none;
}

/* CART TOAST */

.cart-toast {
  position: fixed;
  right: 25px;
  bottom: 25px;
  z-index: 10000;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px 22px;
  background: #222;
  color: #fff;
  font-size: 13px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
}

.cart-toast i {
  color: #7acb85;
  font-size: 18px;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(15px);
}

/* RESPONSIVE */

@media (max-width: 1100px) {
  .product-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .trending-section {
    padding: 45px 3%;
  }

  .section-header h2 {
    font-size: 26px;
  }

  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 15px;
  }

  .product-info {
    padding: 13px 11px;
  }

  .product-name {
    font-size: 13px;
  }

  .product-price strong {
    font-size: 15px;
  }

  .product-actions {
    opacity: 1;
    transform: translate(-50%, 0);
  }

  .quick-view-content {
    grid-template-columns: 1fr;
  }

  .quick-view-image,
  .quick-view-image img {
    min-height: 280px;
    max-height: 350px;
  }

  .quick-view-details {
    padding: 25px;
  }
}

@media (max-width: 480px) {
  .section-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .section-header h2 {
    font-size: 23px;
  }

  .view-all-btn {
    padding: 9px 13px;
  }

  .product-grid {
    gap: 12px;
  }

  .product-image-area {
    aspect-ratio: 3 / 3.8;
  }

  .product-info {
    padding: 11px 9px;
  }

  .product-category {
    font-size: 9px;
  }

  .product-name {
    min-height: 38px;
    font-size: 12px;
  }

  .product-rating {
    gap: 4px;
  }

  .stars {
    font-size: 9px;
  }

  .rating-count {
    font-size: 9px;
  }

  .product-price {
    gap: 5px;
  }

  .product-price strong {
    font-size: 14px;
  }

  .product-price del {
    font-size: 10px;
  }

  .add-cart-btn {
    padding: 9px 5px;
    font-size: 11px;
  }

  .quick-view-overlay {
    padding: 10px;
  }

  .quick-view-details h2 {
    font-size: 22px;
  }
}
</style>
