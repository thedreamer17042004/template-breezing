<script setup lang="ts">
import ArrowSend from '../../../../assets/svg/ArrowSend.vue'
import Behan from '../../../../assets/svg/Behan.vue'
import IconMail from '../../../../assets/svg/IconMail.vue'
import IconMap from '../../../../assets/svg/IconMap.vue'
import IconMapPin from '../../../../assets/svg/IconMapPin.vue'
import IconPhone from '../../../../assets/svg/IconPhone.vue'
import Instagram from '../../../../assets/svg/Instagram.vue'
import SocialMedia from '../../../../assets/svg/SocialMedia.vue'
import Twitter from '../../../../assets/svg/Twitter.vue'

interface FooterLink {
  label: string
  link: string
}

interface FooterSection {
  title: string
  links: FooterLink[]
}

interface Props {
  companyName?: string
  footerSections?: FooterSection[]
  copyrightText?: string
}

defineProps<Props>()
</script>

<template>
  <footer class="w bg-dark">
    <div class="w__container">
      <div class="row">
        <div class="w__section col-12 col-md-6 col-lg-3">
          <PageLink to="/" class="w__title text-decoration-none text-title text-size-20 text-size-md-28 text-700">
            <img :src="companyName" class="w-50" />
          </PageLink>
          <p class="w__des">
            Enabling transmedia human experience through advanced technologies
          </p>
        </div>

        <!-- Footer Links -->
        <div class="w__section col-12 col-md-6 col-lg-6">
          <div class="row justify-content-center">
            <div v-for="section in footerSections ?? []" :key="section.title" class=" col-12 col-md-3">
              <h4 class="w__subtitle text-size-18 text-600">{{ section.title }}</h4>
              <ul class="w__list list-unstyled m-0 p-0">
                <li v-for="link in section.links" :key="link.label" class="w__item">
                  <PageLink :to="link.link" class="text-decoration-none text-size-14 text-400  ">
                    {{ link.label }}
                  </PageLink>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div class="w__section col-12 col-md-6 col-lg-3">
          <h4 class="w__subtitle text-size-18 text-600">Join a Newletter</h4>
          <div>
            <label for="" class="w__label">Your email</label>

            <div class="position-relative ">
              <input type="text" class="reset-form text-form base-style" placeholder="Enter your email" />
              <div class="position-absolute top-50 end-0 translate-middle-y me-3 base-style cursor-pointer">Send
                <span class="ml-2">
                  <ArrowSend />
                </span>
              </div>
            </div>
          </div>


          <div class="d-flex gap-3 mt-5">
            <a class="icon-media">
              <SocialMedia />
            </a>
            <a class="icon-media">
              <Behan />
            </a>

            <a class="icon-media">
              <Instagram />
            </a>
            <a class="icon-media">
              <Twitter />
            </a>
          </div>

        </div>
      </div>


      <div class="w__bottom">
        <div class="w__copyright text-size-14 text-400">
          <div class=" base-style text-white">
            <IconMapPin /> <span class="ml-1 ">20A Tanjong Pagar Road, Singapore 088443</span>
          </div>
          <div class="base-style text-white">
            <IconMail /> <span class="ml-1 ">hello@artechglobal.studio</span>
          </div>
          <div class="base-style text-white">
            <IconPhone /> <span class="ml-1 ">+1 (405) 555-3478</span>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.w {
  color: #fff;
  padding: 100px;
  background: #010101;
  border-top: 1px;
  border-bottom: 1px;
  padding-bottom: 20px;

  @media (max-width:768px) {
    padding-left: 20px;
    padding-right: 20px;

  }

  &__des {
    margin-top: 10px;
    font-size: 16px;
    line-height: 22px;
    font-family: "Roboto", sans-serif;
    font-weight: 400;
    color: #A3A2A6;
  }

  &__container {
    max-width: 1504px;
    margin: auto;

    position: relative;
  }

  &__section {
    margin-bottom: 32px;

    @media (max-width: 768px) {
      margin-bottom: 24px;
      text-align: center;
    }
  }

  &__label {
    font-family: "Roboto", sans-serif;
    font-weight: 700;
    font-size: 14px;
  }

  &__title {
    margin-bottom: 0;
    color: #fff;

    &:hover {
      color: var(--bs-primary);
    }
  }

  &__subtitle {
    margin-bottom: 20px;
    font-family: "Roboto", sans-serif;
    font-weight: 700;
    font-size: 18px;
    line-height: 24px;
    letter-spacing: 0;
    color: #A3A2A6;

    @media (max-width: 768px) {
      text-align: center;
      margin-bottom: 16px;
    }
  }

  &__item {
    margin-bottom: 12px;

    @media (max-width: 768px) {
      text-align: center;
      margin-bottom: 10px;
    }

    a {
      font-family: "Roboto", sans-serif;
      font-size: 16px;
      font-weight: 400;
      line-height: 22px;
      color: white;

      &:hover {
        color: #AD49E1;
        opacity: 1;
      }
    }

  }

  &__bottom {
    padding-top: 24px;
    background: linear-gradient(90deg, rgba(108, 0, 255, 0.1) 0%, rgba(172, 112, 255, 0.1) 62.98%, rgba(27, 0, 55, 0.1) 100%);

  }

  &__copyright {
    color: rgba(255, 255, 255, 0.6);
    margin: 0;
    display: flex;
    justify-content: space-between;

    @media (max-width: 768px) {
      flex-direction: column;


    }
  }
}

.icon-media {
  padding: 8px;
  background: #FFFFFF33;
  border-radius: 999px;
}

.reset-form {
  background: none;
  outline: none;
  border: none;
}

.text-form {
  width: 100%;
  border-bottom: 1px solid #A9A9A9;
  height: 42px;
  color: #6B7280;
}

.base-style {
  font-family: "Roboto", sans-serif;
  font-size: 16px;
  font-weight: 500;
  line-height: 22px;
}
</style>
