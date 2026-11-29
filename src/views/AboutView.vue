
<template>
  <div class="about-page">
    <HeaderView
      :cart-count="cartCount"
      :cart-total="cartTotal"
    />

    <main>
      <!-- DYNAMIC HEADER BANNER -->
      <section
        v-if="headerBanner"
        class="about-dynamic-banner"
        :style="{
          backgroundImage: `linear-gradient(90deg, rgba(32,24,20,.83), rgba(32,24,20,.35)), url('${getImageUrl(headerBanner.image_url || headerBanner.image)}')`
        }"
      >
        <div class="about-banner-content">
          <span>BASTRO KUTIR</span>

          <h1>{{ headerBanner.title }}</h1>

          <p v-if="headerBanner.description">
            {{ headerBanner.description }}
          </p>

          <a
            v-if="headerBanner.button_text && headerBanner.button_link"
            :href="headerBanner.button_link"
            class="about-banner-btn"
          >
            {{ headerBanner.button_text }}
            <i class="bi bi-arrow-right"></i>
          </a>
        </div>
      </section>

      <!-- BRAND INTRO -->
      <section
        v-if="brandIntro"
        class="brand-intro"
        id="our-story"
      >
        <div class="intro-image">
          <img
            v-if="brandIntro.image"
            :src="getImageUrl(brandIntro.image)"
            :alt="brandIntro.title || 'Bastro Kutir'"
          />

          <div class="image-label">
            <span>BASTRO KUTIR</span>
            <small>{{ brandIntro.subtitle || 'Celebrating timeless style' }}</small>
          </div>
        </div>

        <div class="intro-content">
          <span class="section-label">
            {{ brandIntro.subtitle || 'WELCOME TO BASTRO KUTIR' }}
          </span>

          <h2>{{ brandIntro.title }}</h2>

          <p v-if="brandIntro.description">
            {{ brandIntro.description }}
          </p>

          <p v-if="brandIntro.content">
            {{ brandIntro.content }}
          </p>

          <a
            v-if="brandIntro.button_text && brandIntro.button_link"
            :href="brandIntro.button_link"
            class="text-link"
          >
            {{ brandIntro.button_text }}
            <i class="bi bi-arrow-right"></i>
          </a>

          <RouterLink
            v-else
            to="/shop"
            class="text-link"
          >
            EXPLORE OUR COLLECTION
            <i class="bi bi-arrow-right"></i>
          </RouterLink>
        </div>
      </section>

      <!-- BRAND VALUES -->
      <section
        v-if="values.length"
        class="values-section"
      >
        <div class="section-heading">
          <span class="section-label">WHAT WE BELIEVE</span>
          <h2>Our Values</h2>
          <p>The principles that guide everything we do.</p>
        </div>

        <div class="values-grid">
          <div
            v-for="value in values"
            :key="value.id"
            class="value-card"
          >
            <div class="value-icon">
              <i :class="value.icon || 'bi bi-gem'"></i>
            </div>

            <h3>{{ value.title }}</h3>

            <p>{{ value.description }}</p>
          </div>
        </div>
      </section>

      <!-- MISSION & VISION -->
      <section
        v-if="mission || vision"
        class="mission-section"
      >
        <div class="mission-image">
          <img
            v-if="missionImage"
            :src="getImageUrl(missionImage)"
            alt="Bastro Kutir mission and vision"
            @error="$event.target.style.display = 'none'"
          />
        </div>

        <div class="mission-content">
          <div v-if="mission" class="mission-item">
            <span class="section-label">
              {{ mission.subtitle || 'OUR PURPOSE' }}
            </span>

            <h2>{{ mission.title }}</h2>

            <p>
              {{ mission.description || mission.content }}
            </p>
          </div>

          <div
            v-if="mission && vision"
            class="mission-divider"
          ></div>

          <div v-if="vision" class="mission-item">
            <span class="section-label">
              {{ vision.subtitle || 'OUR DREAM' }}
            </span>

            <h2>{{ vision.title }}</h2>

            <p>
              {{ vision.description || vision.content }}
            </p>
          </div>
        </div>
      </section>

      <!-- COLLECTION -->
      <section
        v-if="collections.length"
        class="collection-section"
      >
        <div class="collection-heading">
          <span class="section-label">EXPLORE OUR WORLD</span>

          <h2>Something Beautiful For Everyone</h2>

          <p>
            Discover styles that celebrate your individuality.
          </p>
        </div>

        <div class="collection-grid">
          <RouterLink
            v-for="(collection, index) in collections"
            :key="collection.id"
            :to="collection.button_link || '/shop'"
            class="collection-card"
            :class="{ 'collection-large': index === 0 }"
          >
            <img
              v-if="collection.image"
              :src="getImageUrl(collection.image)"
              :alt="collection.title"
            />

            <div class="collection-overlay">
              <span>
                {{ collection.subtitle || 'BASTRO KUTIR COLLECTION' }}
              </span>

              <h3>{{ collection.title }}</h3>

              <span class="collection-link">
                {{ collection.button_text || 'EXPLORE NOW' }}
                <i class="bi bi-arrow-right"></i>
              </span>
            </div>
          </RouterLink>
        </div>
      </section>

      <!-- WHY CHOOSE US -->
      <section
        v-if="whyChooseUs.length"
        class="why-section"
      >
        <div class="why-image">
          <img
            v-if="whyChooseUs[0].image"
            :src="getImageUrl(whyChooseUs[0].image)"
            alt="Bastro Kutir shopping experience"
            @error="$event.target.style.display = 'none'"
          />
        </div>

        <div class="why-content">
          <span class="section-label">
            THE BASTRO KUTIR EXPERIENCE
          </span>

          <h2>{{ whyChooseUs[0].title }}</h2>

          <p>{{ whyChooseUs[0].description }}</p>

          <div class="why-list">
            <div
              v-for="item in whyChooseUs"
              :key="item.id"
              class="why-item"
            >
              <i class="bi bi-check-circle-fill"></i>

              <div>
                <h4>{{ item.subtitle || item.title }}</h4>

                <p>{{ item.description }}</p>
              </div>
            </div>
          </div>

          <RouterLink to="/shop" class="shop-btn">
            START SHOPPING
            <i class="bi bi-arrow-right"></i>
          </RouterLink>
        </div>
      </section>

      <!-- DYNAMIC FOOTER BANNER -->
      <section
        v-if="footerBanner"
        class="about-footer-banner"
        :style="{
          backgroundImage: `linear-gradient(rgba(36,27,22,.78), rgba(36,27,22,.78)), url('${getImageUrl(footerBanner.image_url || footerBanner.image)}')`
        }"
      >
        <span>YOUR STYLE, YOUR STORY</span>

        <h2>{{ footerBanner.title }}</h2>

        <p v-if="footerBanner.description">
          {{ footerBanner.description }}
        </p>

        <a
          v-if="footerBanner.button_text && footerBanner.button_link"
          :href="footerBanner.button_link"
          class="about-banner-btn"
        >
          {{ footerBanner.button_text }}
          <i class="bi bi-arrow-right"></i>
        </a>
      </section>
    </main>

    <FooterView />
  </div>
</template>


<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

import HeaderView from '../components/HeaderView.vue'
import FooterView from '../components/FooterView.vue'
import { useCart } from '../stores/cart'
import api, { getImageUrl } from '../services/api'

const { cartCount, cartTotal } = useCart()

// Banners
const headerBanner = ref(null)
const footerBanner = ref(null)

// About Page Contents
const aboutContents = ref([])

// Section data
const brandIntro = computed(() => {
  return aboutContents.value.find(
    item => item.section_key === 'brand_intro'
  ) || null
})

const values = computed(() => {
  return aboutContents.value.filter(
    item => item.section_key === 'our_values'
  )
})

const mission = computed(() => {
  return aboutContents.value.find(
    item =>
      item.section_key === 'mission_vision' &&
      item.item_key?.toLowerCase() === 'mission'
  ) || null
})

const vision = computed(() => {
  return aboutContents.value.find(
    item =>
      item.section_key === 'mission_vision' &&
      item.item_key?.toLowerCase() === 'vision'
  ) || null
})

const missionImage = computed(() => {
  return (
    mission.value?.image ||
    vision.value?.image ||
    brandIntro.value?.image ||
    ''
  )
})

const collections = computed(() => {
  return aboutContents.value.filter(
    item => item.section_key === 'collections'
  )
})

const whyChooseUs = computed(() => {
  return aboutContents.value.filter(
    item => item.section_key === 'why_choose_us'
  )
})

// Banner Status
const isBannerActive = (status) => {
  return (
    status === true ||
    status === 1 ||
    status === '1' ||
    status === 'true' ||
    status === 'active'
  )
}

// Fetch Banners
const fetchPageBanners = async () => {
  try {
    const response = await api.get('/public/banners', {
      params: {
        page: 'about'
      }
    })

    const result = response.data

    const banners = Array.isArray(result)
      ? result
      : Array.isArray(result?.data)
        ? result.data
        : Array.isArray(result?.banners)
          ? result.banners
          : []

    headerBanner.value = banners.find(banner =>
      banner.position === 'header' &&
      isBannerActive(banner.status)
    ) || null

    footerBanner.value = banners.find(banner =>
      banner.position === 'footer' &&
      isBannerActive(banner.status)
    ) || null

  } catch (error) {
    console.error('About Page Banner Error:', error)

    headerBanner.value = null
    footerBanner.value = null
  }
}

// Fetch About Contents
const fetchAboutContents = async () => {
  try {
    const response = await api.get('/public/about')

    const result = response.data

    const data = result?.data || {}

    // API returns grouped data by section_key.
    // Supports both grouped and flat response formats.
    if (Array.isArray(data)) {
      aboutContents.value = data.filter(
        item => item.is_active === true ||
                item.is_active === 1 ||
                item.is_active === '1'
      )
    } else {
      aboutContents.value = Object.values(data)
        .flat()
        .filter(item =>
          item &&
          (
            item.is_active === true ||
            item.is_active === 1 ||
            item.is_active === '1'
          )
        )
    }

    // Sort each section by sort_order
    aboutContents.value.sort((a, b) => {
      return Number(a.sort_order || 0) - Number(b.sort_order || 0)
    })

  } catch (error) {
    console.error('About Page Content Error:', error)
    aboutContents.value = []
  }
}

// Load Page Data
const loadAboutPage = async () => {
  await Promise.all([
    fetchPageBanners(),
    fetchAboutContents()
  ])
}

onMounted(() => {
  loadAboutPage()
})
</script>

<style scoped>
* {
  box-sizing: border-box;
}

.about-page {
  width: 100%;
  min-height: 100vh;
  overflow-x: hidden;
  color: #302923;
  background: #fff;
}

.section-label {
  display: inline-block;
  color: #b18a58;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2.5px;
  margin-bottom: 16px;
}

/* DYNAMIC HEADER BANNER */

.about-dynamic-banner {
  position: relative;
  min-height: 480px;
  display: flex;
  align-items: center;
  padding: 70px 10%;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}

.about-banner-content {
  max-width: 650px;
  color: #fff;
}

.about-banner-content > span {
  color: #d8b783;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 4px;
}

.about-banner-content h1 {
  font-family: Georgia, serif;
  font-size: clamp(40px, 6vw, 65px);
  line-height: 1.15;
  font-weight: 400;
  margin: 20px 0;
}

.about-banner-content p {
  max-width: 470px;
  color: #eee7df;
  font-size: 14px;
  line-height: 1.9;
  margin-bottom: 25px;
}

.about-banner-btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 15px 25px;
  background: #bd955e;
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  text-decoration: none;
  transition: .3s;
}

.about-banner-btn:hover {
  background: #fff;
  color: #302923;
}

/* BRAND INTRO */

.brand-intro {
  max-width: 1200px;
  margin: 0 auto;
  padding: 110px 25px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 85px;
}

.intro-image {
  position: relative;
  height: 540px;
}

.intro-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-label {
  position: absolute;
  right: -30px;
  bottom: 35px;
  background: #fff;
  padding: 22px 30px;
  min-width: 220px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 10px 35px rgba(0,0,0,.10);
}

.image-label span {
  font-family: Georgia, serif;
  font-size: 18px;
  letter-spacing: 2px;
}

.image-label small {
  color: #a78b69;
  font-size: 11px;
  margin-top: 5px;
}

.intro-content h2 {
  font-family: Georgia, serif;
  font-size: clamp(34px, 4vw, 47px);
  font-weight: 400;
  line-height: 1.2;
  margin: 0 0 25px;
}

.intro-content p {
  color: #77716c;
  font-size: 14px;
  line-height: 2;
  margin-bottom: 17px;
}

.text-link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-top: 17px;
  color: #a17b4c;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  text-decoration: none;
  border-bottom: 1px solid #bd955e;
  padding-bottom: 8px;
}

/* VALUES */

.values-section {
  padding: 90px 25px 100px;
  background: #f8f6f2;
}

.section-heading {
  text-align: center;
  margin-bottom: 55px;
}

.section-heading h2,
.collection-heading h2 {
  font-family: Georgia, serif;
  font-size: 42px;
  font-weight: 400;
  margin: 0 0 12px;
}

.section-heading p,
.collection-heading p {
  color: #89827b;
  font-size: 14px;
}

.values-grid {
  max-width: 1200px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.value-card {
  padding: 40px 25px;
  text-align: center;
  background: #fff;
  transition: .3s;
}

.value-card:hover {
  transform: translateY(-7px);
  box-shadow: 0 15px 35px rgba(0,0,0,.07);
}

.value-icon {
  width: 65px;
  height: 65px;
  margin: 0 auto 22px;
  border: 1px solid #d8c3a6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ad8756;
  font-size: 25px;
}

.value-card h3 {
  font-family: Georgia, serif;
  font-size: 20px;
  font-weight: 400;
  margin-bottom: 13px;
}

.value-card p {
  color: #89827b;
  font-size: 12px;
  line-height: 1.9;
  margin: 0;
}

/* MISSION */

.mission-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 560px;
  background: #302923;
}

.mission-image {
  min-height: 560px;
}

.mission-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.mission-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 70px 12%;
  color: #fff;
}

.mission-item h2 {
  font-family: Georgia, serif;
  font-size: 37px;
  font-weight: 400;
  margin: 0 0 15px;
}

.mission-item p {
  color: #c9c0b8;
  font-size: 13px;
  line-height: 2;
  max-width: 450px;
}

.mission-divider {
  height: 1px;
  width: 100%;
  background: rgba(255,255,255,.18);
  margin: 25px 0;
}

/* COLLECTION */

.collection-section {
  max-width: 1250px;
  margin: auto;
  padding: 100px 25px;
}

.collection-heading {
  text-align: center;
  margin-bottom: 45px;
}

.collection-grid {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  grid-template-rows: 260px 260px;
  gap: 20px;
}

.collection-card {
  position: relative;
  display: block;
  overflow: hidden;
  color: #fff;
  text-decoration: none;
}

.collection-large {
  grid-row: span 2;
}

.collection-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .6s;
}

.collection-card:hover img {
  transform: scale(1.06);
}

.collection-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    0deg,
    rgba(24,19,16,.78),
    rgba(24,19,16,.05) 75%
  );
}

.collection-overlay {
  position: absolute;
  z-index: 1;
  left: 30px;
  right: 20px;
  bottom: 28px;
}

.collection-overlay > span:first-child {
  color: #dfc19a;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 2px;
}

.collection-overlay h3 {
  font-family: Georgia, serif;
  font-size: 27px;
  font-weight: 400;
  margin: 8px 0 12px;
}

.collection-link {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
}

/* WHY CHOOSE US */

.why-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 80px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 25px 25px 110px;
}

.why-image {
  height: 520px;
}

.why-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.why-content h2 {
  font-family: Georgia, serif;
  font-size: 44px;
  line-height: 1.2;
  font-weight: 400;
  margin: 0 0 18px;
}

.why-content > p {
  color: #827a72;
  font-size: 14px;
  line-height: 1.9;
  margin-bottom: 30px;
}

.why-item {
  display: flex;
  gap: 15px;
  margin-bottom: 23px;
}

.why-item > i {
  color: #b18a58;
  font-size: 20px;
  margin-top: 3px;
}

.why-item h4 {
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 6px;
}

.why-item p {
  color: #89827b;
  font-size: 12px;
  margin: 0;
  line-height: 1.7;
}

.shop-btn {
  display: inline-flex;
  align-items: center;
  gap: 15px;
  margin-top: 15px;
  padding: 15px 27px;
  background: #302923;
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  text-decoration: none;
  transition: .3s;
}

.shop-btn:hover {
  background: #bd955e;
}

/* DYNAMIC FOOTER BANNER */

.about-footer-banner {
  padding: 85px 20px;
  text-align: center;
  color: #fff;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}

.about-footer-banner > span {
  color: #d9b987;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
}

.about-footer-banner h2 {
  font-family: Georgia, serif;
  font-size: 43px;
  font-weight: 400;
  margin: 17px 0;
}

.about-footer-banner p {
  color: #e0d8d0;
  font-size: 14px;
  line-height: 1.8;
  max-width: 550px;
  margin: 0 auto 27px;
}

/* RESPONSIVE */

@media (max-width: 900px) {
  .brand-intro {
    gap: 45px;
  }

  .values-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .why-section {
    gap: 40px;
  }

  .why-content h2 {
    font-size: 36px;
  }
}

@media (max-width: 650px) {
  .about-dynamic-banner {
    min-height: 400px;
    padding: 55px 25px;
  }

  .about-banner-content h1 {
    font-size: 40px;
  }

  .about-banner-content p {
    font-size: 13px;
  }

  .brand-intro {
    grid-template-columns: 1fr;
    padding: 65px 20px;
    gap: 45px;
  }

  .intro-image {
    height: 400px;
    margin-right: 15px;
  }

  .image-label {
    right: -15px;
    bottom: 20px;
  }

  .intro-content h2 {
    font-size: 36px;
  }

  .values-section {
    padding: 65px 15px;
  }

  .section-heading h2,
  .collection-heading h2 {
    font-size: 33px;
  }

  .values-grid {
    gap: 12px;
  }

  .value-card {
    padding: 28px 13px;
  }

  .value-card h3 {
    font-size: 17px;
  }

  .value-card p {
    font-size: 11px;
  }

  .value-icon {
    width: 55px;
    height: 55px;
    font-size: 22px;
  }

  .mission-section {
    grid-template-columns: 1fr;
  }

  .mission-image {
    min-height: 350px;
    height: 350px;
  }

  .mission-content {
    padding: 55px 25px;
  }

  .mission-item h2 {
    font-size: 32px;
  }

  .collection-section {
    padding: 65px 15px;
  }

  .collection-grid {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 250px 200px;
    gap: 10px;
  }

  .collection-large {
    grid-column: span 2;
    grid-row: auto;
  }

  .collection-overlay {
    left: 15px;
    bottom: 16px;
  }

  .collection-overlay h3 {
    font-size: 20px;
  }

  .collection-overlay > span:first-child {
    font-size: 8px;
  }

  .collection-link {
    font-size: 9px;
  }

  .why-section {
    grid-template-columns: 1fr;
    padding: 10px 20px 70px;
    gap: 35px;
  }

  .why-image {
    height: 350px;
  }

  .why-content h2 {
    font-size: 36px;
  }

  .about-footer-banner {
    padding: 65px 20px;
  }

  .about-footer-banner h2 {
    font-size: 34px;
  }
}
</style>
