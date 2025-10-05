<script setup lang="ts">
import IconMailBox from '../../../assets/svg/IconMailBox.vue'
import IconMap from '../../../assets/svg/IconMap.vue'
import ArrowUpRightBigFromCircle from '../../../assets/svg/ArrowUpRightBigFromCircle.vue';

interface Service {
  title: string
  description: string
  icon: string
  img: string,
  imgHover: string
}

interface Props {
  title?: string
  subtitle?: string
  services?: Service[]
}

const props = withDefaults(defineProps<Props>(), {})
</script>

<template>
  <div class="w s-section bg-secondary">
    <!-- container -->
    <div class="w__container">
      <!-- Section Header -->
      <h2 class="w__title">{{ title }}</h2>

      <!-- Services Grid -->
      <div class="s-section__content">
        <div class="row g-sm-5 g-md-3 gy-5">
          <div v-for="service in services" :key="service.title" class="col-12 col-md-6 col-lg-4 w__item">
            <div class="w-card">
              <div class="d-flex flex-column justify-content-between h-100">
                <div class="w-card__content">
                  <h3 class="w-card__title text-600">{{ service.title }}</h3>
                  <p class="w-card__desc text-400">{{ service.description }}</p>
                </div>
                <div class="d-flex justify-content-end mt-4" style="position: relative;bottom: -15px;">
                  <div class="w-card__blockimage">
                    <img :src="service.imgHover" alt="" class="w-card__defaultimage">
                  </div>
                </div>
              </div>
              <div class="w-card__rectangle">
              </div>
              <div class="w-card__icon">

                <ArrowUpRightBigFromCircle />

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.w {
  position: relative;
  padding: 120px 100px 120px 100px;
  background-image: url('../../../public/upload/blur.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;


  @media (max-width: 768px) {
    padding-left: 20px;
    padding-right: 20px;

  }


  &__container {
    max-width: 1504px;
    margin: auto;
  }

  &__title {
    color: #7A1CAC;
    text-align: center;
    font-family: "Anton", sans-serif;
    font-size: 64px;
    font-weight: 400;
    line-height: 84px;
    letter-spacing: 0px;
    margin-bottom: 20px;

    @media (max-width: 768px) {
      font-size: 40px;
    }
  }

  &__item {
    // width: 392px;
  }
}

.w-card {
  padding-right: 32px;
  padding-bottom: 0px;
  border-radius: 20px;
  transition: transform 0.3s ease;
  height: 100%;
  margin-bottom: 32px;
  border: 1px solid #D9D9D9;
  background: rgb(255, 255, 255, .8);
  position: relative;

  margin-top: 15px;

  &__icon {
    display: none;
    position: absolute;
    right: -10px;
    background-color: red;
    width: 92px;
    height: 92px;
    top: 0px;
    border-radius: 9999px;
    color: white;
    background: linear-gradient(180deg, #7A1CAC 0%, #AC70FF 79.81%);
    box-shadow: 0px 1px 2px 0px #0000000D;

  }

  &__hoverimage {
    display: none;

  }

  &__defaultimage {
    width: 229.55px;
    height: 200.45px;
    border-radius: 32.33px;
    object-fit: cover;
    transform: rotate(10deg);
    filter: grayscale(100%) contrast(70%);
  }

  &:hover {
    background: none;
    border: none;
    background-image: url("../../../public/upload/Subtract.png");
    background-repeat: no-repeat;
    background-size: cover;


    .w-card__icon {
      display: flex !important;
      justify-content: center;
      align-items: center;
    }

    .w-card__rectangle {
      transition: all 300ms ease-in-out;
      background: linear-gradient(0deg, rgba(172, 112, 255, 0.5) 0%, rgba(255, 255, 255, 0.3) 100%) !important;
    }

    .w-card__defaultimage {
      filter: brightness(100%);

    }


    .w-card__blockimage {
      &::after {
        background: linear-gradient(180deg, #B429FE 0%, #AC70FF 79.81%);
        box-shadow: 0px 4px 20px 0px #17161A4D;

      }
    }
  }

  &__title {
    font-size: 24px;
    line-height: 36px;
    font-family: "Anton", sans-serif;
    font-weight: 400;
    margin-bottom: 16px;
    color: #323038;


  }

  &__content {
    padding: 32px;
  }

  &__desc {
    font-size: 18px;
    line-height: 24px;
    font-family: 'Roboto', sans-serif;
    color: #5F5D65
  }

  &__blockimage {
    position: relative;

    img {
      position: relative;
      z-index: 999;
    }

    &::after {
      content: "";
      position: absolute;
      // top: 21px;
      left: 0px;
      box-shadow: 0px 4px 20px 0px #17161A4D;
      background-color: #C1C0C3;
      border-radius: 33.32px;
      z-index: 100;
      transform: rotate(26deg);
      width: 229.55px;
      height: 200.45px;
    }

  }

  &__rectangle {
    position: absolute;
    width: 100%;
    bottom: 0;
    backdrop-filter: blur(0px);
    background: linear-gradient(0deg, rgba(66, 66, 66, 0.5) 0%, rgba(23, 22, 26, 0) 100%);
    display: block;
    height: 105px;
    border-bottom-left-radius: 20px;
    border-bottom-right-radius: 20px;
    transition: all 300ms ease-in-out;

  }
}
</style>
