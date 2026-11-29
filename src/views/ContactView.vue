
<template>
  <div class="contact-page">
    <HeaderView
      :cart-count="cartCount"
      :cart-total="cartTotal"
    />

    <!-- DYNAMIC HEADER BANNER -->
    <section
      v-if="headerBanner"
      class="contact-backend-banner contact-header-banner"
      :style="{
        backgroundImage: `linear-gradient(rgba(25,20,17,.65), rgba(25,20,17,.65)), url('${getImageUrl(headerBanner.image_url || headerBanner.image)}')`
      }"
    >
      <div class="contact-banner-content">
        <h2 v-if="headerBanner.title">
          {{ headerBanner.title }}
        </h2>

        <p v-if="headerBanner.description">
          {{ headerBanner.description }}
        </p>

        <a
          v-if="headerBanner.button_link"
          :href="headerBanner.button_link"
          class="contact-banner-button"
        >
          {{ headerBanner.button_text || 'Explore Now' }}
          <i class="bi bi-arrow-right"></i>
        </a>
      </div>
    </section>

    <main>
      <!-- CONTACT INTRO -->
      <section class="contact-intro" id="contact-main">
        <div class="intro-left">
          <span class="section-eyebrow">CONTACT BASTRO KUTIR</span>
          <h2>We're Here<br />For <em>You.</em></h2>
        </div>

        <div class="intro-right">
          <p>
            At Bastro Kutir, we believe great shopping begins
            with great service. Whether you need help with an
            order, product information or anything else, our
            team is ready to assist.
          </p>
        </div>
      </section>

      <!-- CONTACT MAIN -->
      <section class="contact-main">

        <!-- LEFT INFORMATION -->
        <div class="contact-information">
          <div class="info-heading">
            <span class="section-eyebrow">LET'S CONNECT</span>
            <h3>Reach Out To Us</h3>
            <p>
              Choose the easiest way to get in touch.
              We look forward to hearing from you.
            </p>
          </div>

          <div class="info-list">
            <a
              href="mailto:support@bastrokutir.com"
              class="info-card"
            >
              <div class="info-icon">
                <i class="bi bi-envelope"></i>
              </div>

              <div>
                <span>EMAIL US</span>
                <h4>support@bastrokutir.com</h4>
                <small>Send us your questions anytime</small>
              </div>

              <i class="bi bi-arrow-up-right info-arrow"></i>
            </a>

            <div class="info-card">
              <div class="info-icon">
                <i class="bi bi-geo-alt"></i>
              </div>

              <div>
                <span>VISIT US</span>
                <h4>Mirpur, Dhaka</h4>
                <small>Bangladesh</small>
              </div>

              <i class="bi bi-arrow-up-right info-arrow"></i>
            </div>

            <div class="info-card">
              <div class="info-icon">
                <i class="bi bi-clock"></i>
              </div>

              <div>
                <span>BUSINESS HOURS</span>
                <h4>Customer Support</h4>
                <small>Contact us for assistance and availability</small>
              </div>

              <i class="bi bi-arrow-up-right info-arrow"></i>
            </div>
          </div>

          <div class="social-area">
            <span>FOLLOW OUR JOURNEY</span>

            <div class="social-links">
              <a href="#" aria-label="Facebook">
                <i class="bi bi-facebook"></i>
              </a>

              <a href="#" aria-label="Instagram">
                <i class="bi bi-instagram"></i>
              </a>

              <a href="#" aria-label="Pinterest">
                <i class="bi bi-pinterest"></i>
              </a>

              <a href="#" aria-label="YouTube">
                <i class="bi bi-youtube"></i>
              </a>
            </div>
          </div>
        </div>

        <!-- CONTACT FORM -->
        <div class="contact-form-wrapper">
          <div class="form-heading">
            <span class="section-eyebrow">SEND US A MESSAGE</span>
            <h3>How Can We Help?</h3>
            <p>
              Fill in the details below and we'll be happy
              to hear from you.
            </p>
          </div>

          <form @submit.prevent="submitForm">
            <div class="form-row">
              <div class="form-group">
                <label for="firstName">YOUR NAME *</label>

                <input
                  id="firstName"
                  v-model.trim="form.name"
                  type="text"
                  placeholder="Enter your full name"
                  maxlength="255"
                  required
                />
              </div>

              <div class="form-group">
                <label for="email">EMAIL ADDRESS *</label>

                <input
                  id="email"
                  v-model.trim="form.email"
                  type="email"
                  placeholder="your@email.com"
                  maxlength="255"
                  required
                />
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="phone">PHONE NUMBER</label>

                <input
                  id="phone"
                  v-model.trim="form.phone"
                  type="tel"
                  placeholder="+880 1XXXXXXXXX"
                  maxlength="30"
                />
              </div>

              <div class="form-group">
                <label for="subject">SUBJECT *</label>

                <select
                  id="subject"
                  v-model="form.subject"
                  required
                >
                  <option value="" disabled>Select a subject</option>
                  <option value="Order Inquiry">Order Inquiry</option>
                  <option value="Product Information">Product Information</option>
                  <option value="Shipping & Delivery">Shipping & Delivery</option>
                  <option value="Return & Exchange">Return & Exchange</option>
                  <option value="Payment Issue">Payment Issue</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div class="form-group message-group">
              <label for="message">YOUR MESSAGE *</label>

              <textarea
                id="message"
                v-model.trim="form.message"
                rows="5"
                maxlength="5000"
                placeholder="Tell us how we can help you..."
                required
              ></textarea>
            </div>

            <button
              type="submit"
              class="submit-button"
              :disabled="submitting"
            >
              {{ submitting ? 'PLEASE WAIT...' : 'SEND MESSAGE' }}
              <i class="bi bi-arrow-right"></i>
            </button>

            <p class="form-note">
              <i class="bi bi-shield-check"></i>
              Your information will be used only to respond to your inquiry.
            </p>

            <div v-if="successMessage" class="form-success">
              <i class="bi bi-check-circle-fill"></i>
              {{ successMessage }}
            </div>

            <div v-if="errorMessage" class="form-error">
              <i class="bi bi-exclamation-circle-fill"></i>
              {{ errorMessage }}
            </div>
          </form>
        </div>
      </section>

      <!-- IMAGE STRIP -->
      <section class="contact-image-strip">
        <div class="strip-image">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85"
            alt="Fashion shopping"
          />
        </div>

        <div class="strip-content">
          <span class="section-eyebrow">YOUR STYLE MATTERS</span>

          <h2>Every Detail.<br /><em>Every Experience.</em></h2>

          <p>
            From discovering your favourite collection to
            receiving your order, we're here to make every
            moment feel special.
          </p>

          <RouterLink to="/shop" class="strip-button">
            EXPLORE COLLECTION
            <i class="bi bi-arrow-right"></i>
          </RouterLink>
        </div>
      </section>

      <!-- LOCATION -->
      <section class="location-section">
        <div class="location-heading">
          <span class="section-eyebrow">FIND US</span>
          <h2>Our Location</h2>
          <p>Mirpur, Dhaka, Bangladesh</p>
        </div>

        <div class="map-wrapper">
          <iframe
            title="Map showing Mirpur, Dhaka"
            src="https://www.google.com/maps?q=Mirpur,Dhaka,Bangladesh&output=embed"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          ></iframe>
        </div>
      </section>
    </main>

    <!-- DYNAMIC FOOTER BANNER -->
    <section
      v-if="footerBanner"
      class="contact-backend-banner contact-footer-banner"
      :style="{
        backgroundImage: `linear-gradient(rgba(25,20,17,.65), rgba(25,20,17,.65)), url('${getImageUrl(footerBanner.image_url || footerBanner.image)}')`
      }"
    >
      <div class="contact-banner-content">
        <h2 v-if="footerBanner.title">
          {{ footerBanner.title }}
        </h2>

        <p v-if="footerBanner.description">
          {{ footerBanner.description }}
        </p>

        <a
          v-if="footerBanner.button_link"
          :href="footerBanner.button_link"
          class="contact-banner-button"
        >
          {{ footerBanner.button_text || 'Explore Now' }}
          <i class="bi bi-arrow-right"></i>
        </a>
      </div>
    </section>

    <FooterView />
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

import HeaderView from '../components/HeaderView.vue'
import FooterView from '../components/FooterView.vue'
import { useCart } from '../stores/cart'
import api, { getImageUrl } from '../services/api'

const {
  cartCount,
  cartTotal
} = useCart()

// =====================================
// BANNERS
// =====================================

const headerBanner = ref(null)
const footerBanner = ref(null)

function isBannerActive(banner) {
  const status = banner?.status

  return (
    status === true ||
    status === 1 ||
    ['active', '1', 'true'].includes(
      String(status).toLowerCase()
    )
  )
}

async function fetchPageBanners() {
  try {
    const response = await api.get('/public/banners', {
      params: {
        page: 'contact'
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
      String(banner.position).toLowerCase() === 'header' &&
      isBannerActive(banner)
    ) || null

    footerBanner.value = banners.find(banner =>
      String(banner.position).toLowerCase() === 'footer' &&
      isBannerActive(banner)
    ) || null

    console.log('Contact page banners:', banners)

  } catch (error) {
    console.error(
      'Contact banner loading error:',
      error.response?.data || error.message
    )

    headerBanner.value = null
    footerBanner.value = null
  }
}

// =====================================
// CONTACT FORM
// =====================================

const form = reactive({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

const submitting = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

async function submitForm() {
  if (submitting.value) return

  submitting.value = true
  successMessage.value = ''
  errorMessage.value = ''

  try {
    const response = await api.post('/contact-messages', {
      name: form.name,
      email: form.email,
      phone: form.phone || null,
      subject: form.subject,
      message: form.message
    })

    const data = response.data

    successMessage.value =
      data.message ||
      'Thank you! Your message has been sent successfully.'

    form.name = ''
    form.email = ''
    form.phone = ''
    form.subject = ''
    form.message = ''

  } catch (error) {
    console.error(
      'Contact form error:',
      error.response?.data || error.message
    )

    const responseData = error.response?.data

    if (
      error.response?.status === 422 &&
      responseData?.errors
    ) {
      const firstError = Object.values(responseData.errors)[0]

      errorMessage.value = Array.isArray(firstError)
        ? firstError[0]
        : 'Please check your information.'

    } else {
      errorMessage.value =
        responseData?.message ||
        'Unable to send your message. Please try again.'
    }

  } finally {
    submitting.value = false
  }
}

// =====================================
// PAGE LOAD
// =====================================

onMounted(() => {
  fetchPageBanners()
})
</script>

<style scoped>
* {
  box-sizing: border-box;
}

.contact-page {
  width: 100%;
  min-height: 100vh;
  overflow-x: hidden;
  background: #fff;
  color: #302923;
}

.section-eyebrow {
  display: inline-block;
  color: #b18a58;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2.5px;
}

/* BACKEND BANNERS */

.contact-backend-banner {
  width: 100%;
  min-height: 260px;
  padding: 50px 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.contact-header-banner,
.contact-footer-banner {
  min-height: 260px;
}

.contact-banner-content {
  width: min(850px, 100%);
  color: #fff;
}

.contact-banner-content h2 {
  font-family: Georgia, serif;
  font-size: clamp(30px, 4vw, 48px);
  font-weight: 400;
  line-height: 1.2;
  margin: 0 0 15px;
  color: #fff;
}

.contact-banner-content p {
  max-width: 650px;
  margin: 0 auto 22px;
  color: rgba(255,255,255,.9);
  font-size: 14px;
  line-height: 1.8;
}

.contact-banner-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 13px 25px;
  background: #bd955e;
  color: #fff;
  text-decoration: none;
  font-size: 11px;
  font-weight: 700;
  transition: .25s;
}

.contact-banner-button:hover {
  background: #fff;
  color: #302923;
}

/* INTRO */

.contact-intro {
  max-width: 1180px;
  margin: auto;
  padding: 85px 25px 55px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 70px;
  align-items: end;
}

.intro-left h2 {
  font-family: Georgia, serif;
  font-size: 57px;
  line-height: 1.1;
  font-weight: 400;
  margin: 15px 0 0;
}

.intro-left h2 em {
  color: #b18a58;
}

.intro-right {
  padding-bottom: 7px;
}

.intro-right p {
  color: #827a72;
  font-size: 14px;
  line-height: 2;
  max-width: 520px;
  margin: 0;
}

/* MAIN CONTACT */

.contact-main {
  max-width: 1180px;
  margin: 20px auto 100px;
  padding: 0 25px;
  display: grid;
  grid-template-columns: .85fr 1.15fr;
  gap: 55px;
  align-items: start;
}

.contact-information {
  padding: 35px 0;
}

.info-heading h3,
.form-heading h3 {
  font-family: Georgia, serif;
  font-size: 34px;
  font-weight: 400;
  margin: 13px 0;
}

.info-heading > p,
.form-heading > p {
  color: #888078;
  font-size: 13px;
  line-height: 1.8;
}

.info-list {
  margin-top: 40px;
}

.info-card {
  display: flex;
  align-items: center;
  gap: 17px;
  padding: 21px 0;
  border-bottom: 1px solid #eee9e2;
  text-decoration: none;
  color: inherit;
}

.info-icon {
  flex-shrink: 0;
  width: 49px;
  height: 49px;
  border: 1px solid #e4d8c7;
  color: #ad8756;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 19px;
  transition: .3s;
}

.info-card:hover .info-icon {
  background: #bd955e;
  color: #fff;
}

.info-card > div:nth-child(2) {
  flex: 1;
  min-width: 0;
}

.info-card span {
  color: #b18a58;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.info-card h4 {
  font-size: 14px;
  font-weight: 600;
  margin: 5px 0;
  overflow-wrap: anywhere;
}

.info-card small {
  display: block;
  color: #969089;
  font-size: 11px;
  line-height: 1.6;
}

.info-arrow {
  color: #b18a58;
  font-size: 15px;
}

.social-area {
  margin-top: 35px;
}

.social-area > span {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.social-links {
  display: flex;
  gap: 10px;
  margin-top: 17px;
}

.social-links a {
  width: 37px;
  height: 37px;
  border: 1px solid #e5ddd3;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #75695e;
  text-decoration: none;
  transition: .3s;
}

.social-links a:hover {
  background: #302923;
  border-color: #302923;
  color: #fff;
}

/* FORM */

.contact-form-wrapper {
  background: #faf8f5;
  padding: 42px;
  border: 1px solid #f0ebe4;
}

.form-heading {
  margin-bottom: 30px;
}

.form-heading h3 {
  font-size: 35px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 23px;
  min-width: 0;
}

.form-group label {
  color: #665b50;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.2px;
  margin-bottom: 10px;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  min-width: 0;
  border: 1px solid #e6dfd6;
  border-radius: 0;
  outline: none;
  background: #fff;
  color: #302923;
  font-family: inherit;
  font-size: 12px;
  padding: 15px 14px;
  transition: border-color .3s, box-shadow .3s;
}

.form-group input,
.form-group select {
  height: 49px;
}

.form-group textarea {
  min-height: 130px;
  resize: vertical;
  line-height: 1.7;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: #bd955e;
  box-shadow: 0 0 0 3px rgba(189,149,94,.10);
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #aaa39b;
}

.submit-button {
  width: 100%;
  min-height: 53px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  border: none;
  background: #302923;
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
  cursor: pointer;
  transition: .3s;
}

.submit-button:hover:not(:disabled) {
  background: #bd955e;
}

.submit-button:disabled {
  opacity: .7;
  cursor: wait;
}

.form-note {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #928a82;
  font-size: 10px;
  line-height: 1.6;
  margin: 17px 0 0;
}

.form-note i {
  color: #a98a60;
  font-size: 14px;
}

.form-success {
  margin-top: 18px;
  padding: 14px;
  background: #eaf4ec;
  color: #276b3b;
  font-size: 12px;
  line-height: 1.7;
}

.form-success i {
  margin-right: 7px;
}

.form-error {
  margin-top: 18px;
  padding: 14px;
  background: #fbeaea;
  color: #b42318;
  font-size: 12px;
  line-height: 1.7;
}

.form-error i {
  margin-right: 7px;
}

/* IMAGE STRIP */

.contact-image-strip {
  max-width: 1180px;
  margin: 0 auto 100px;
  padding: 0 25px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 440px;
  background: #302923;
}

.strip-image {
  min-height: 440px;
}

.strip-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.strip-content {
  padding: 55px 10%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  color: #fff;
}

.strip-content h2 {
  font-family: Georgia, serif;
  font-size: 42px;
  line-height: 1.2;
  font-weight: 400;
  margin: 20px 0;
}

.strip-content h2 em {
  color: #d6b17f;
}

.strip-content p {
  color: #d0c6bc;
  font-size: 13px;
  line-height: 1.9;
  margin-bottom: 25px;
}

.strip-button {
  display: inline-flex;
  align-items: center;
  gap: 13px;
  padding: 14px 20px;
  background: #bd955e;
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
  text-decoration: none;
  transition: .3s;
}

.strip-button:hover {
  background: #fff;
  color: #302923;
}

/* MAP */

.location-section {
  max-width: 1180px;
  margin: 0 auto 100px;
  padding: 0 25px;
}

.location-heading {
  text-align: center;
  margin-bottom: 30px;
}

.location-heading h2 {
  font-family: Georgia, serif;
  font-size: 39px;
  font-weight: 400;
  margin: 12px 0 8px;
}

.location-heading p {
  color: #89827b;
  font-size: 13px;
}

.map-wrapper {
  height: 380px;
  overflow: hidden;
  background: #f2eee8;
  border: 1px solid #eee8df;
}

.map-wrapper iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}

/* RESPONSIVE */

@media (max-width: 900px) {
  .contact-main {
    gap: 30px;
  }

  .contact-form-wrapper {
    padding: 28px;
  }

  .contact-image-strip {
    grid-template-columns: 1fr 1fr;
  }

  .strip-content {
    padding: 35px 8%;
  }

  .strip-content h2 {
    font-size: 34px;
  }
}

@media (max-width: 650px) {
  .contact-backend-banner {
    min-height: 220px;
    padding: 35px 18px;
  }

  .contact-banner-content h2 {
    font-size: 30px;
  }

  .contact-banner-content p {
    font-size: 13px;
  }

  .contact-intro {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 60px 20px 30px;
  }

  .intro-left h2 {
    font-size: 46px;
  }

  .intro-right p {
    font-size: 13px;
  }

  .contact-main {
    grid-template-columns: 1fr;
    gap: 25px;
    margin: 10px auto 65px;
    padding: 0 15px;
  }

  .contact-information {
    padding: 20px 5px;
  }

  .info-heading h3,
  .form-heading h3 {
    font-size: 30px;
  }

  .contact-form-wrapper {
    padding: 25px 17px;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .contact-image-strip {
    grid-template-columns: 1fr;
    margin: 0 15px 65px;
    padding: 0;
  }

  .strip-image {
    min-height: 300px;
    height: 300px;
  }

  .strip-content {
    padding: 40px 25px;
  }

  .strip-content h2 {
    font-size: 36px;
  }

  .location-section {
    padding: 0 15px;
    margin-bottom: 65px;
  }

  .location-heading h2 {
    font-size: 33px;
  }

  .map-wrapper {
    height: 300px;
  }
}
</style>
