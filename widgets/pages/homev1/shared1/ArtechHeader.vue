<script setup lang="ts">
import { ref } from 'vue'
import IconMenu from '../../../../assets/svg/IconMenu.vue';
import IconClose from '../../../../assets/svg/IconClose.vue';
import IconMail from '../../../../assets/svg/IconMail.vue';
import ArrowUpRightFromCircle from '../../../../assets/svg/ArrowUpRightFromCircle.vue';
interface MenuItem {
  label: string
  link: string
  children?: MenuItem[]
}

interface Props {
  logoText?: string
  menuItems?: MenuItem[]
}

// defineProps<Props>()
const props = withDefaults(defineProps<Props>(), {
  logoText: "upload/logo.png",
  menuItems: () => [
    { label: "About", link: "/#", children: [] },
    { label: "Service", link: "/#", children: [{ label: 'Breezing', link: "/#" }, { label: 'FestX', link: "/#" }, { label: 'Trava', link: "/#" }, { label: "Striv", link: "/#" }] },
    { label: "Insights", link: "/#", children: [] },
    { label: "Pricing", link: "/#", children: [] }
  ]
})

const isMobileOpen = ref(false)

const toggleMobile = () => {
  isMobileOpen.value = !isMobileOpen.value
}
</script>

<template>
  <header class="w ">
    <div class="container p-none">
      <div class="w__content d-flex align-items-center justify-content-between">
        <!-- Logo -->
        <div class="w__logo">
          <PageLink to="/" class="text-decoration-none text-title">
            <img :src='logoText' />
          </PageLink>
        </div>

        <!-- Desktop Navigation -->
        <nav class="w__nav d-none d-md-flex">
          <ul class="list-unstyled d-flex gap-2 mb-0">
            <li v-for="item in menuItems" :key="item.label" class="w__item">
              <PageLink :to="item.link" class="text-decoration-none">
                {{ item.label }}
              </PageLink>

              <ul v-if="item.children!.length > 0" class="position-absolute list-unstyled w__childmenu d-none">
                <li v-for="child in item.children">
                  <PageLink :to="child.link" class="text-decoration-none">
                    {{ child.label }}
                  </PageLink>
                </li>
              </ul>
            </li>
          </ul>
        </nav>

        <!-- Mobile Toggle -->
        <button class="w__toggle d-md-none" @click="toggleMobile" :aria-expanded="isMobileOpen">
          <IconMenu v-if="!isMobileOpen" class="w__icon" />
          <IconClose v-else class="w__icon" />
        </button>

        <div class=" gap-2 d-none d-md-flex">
          <a class="w__button text-decoration-none">Contact us <span>
              <IconMail />
            </span></a>
          <a class="w__button text-decoration-none w__registerbutton">Sign up
            <span>
              <ArrowUpRightFromCircle />
            </span>
          </a>
        </div>
      </div>

      <!-- Mobile Navigation -->
      <nav class="w__mobile d-md-none" :class="{ 'is-open': isMobileOpen }">
        <!-- <ul class="list-unstyled mb-0">
          <li v-for="item in menuItems" :key="item.label" class="w__item">
            <PageLink :to="item.link" class="text-decoration-none d-block text-title" @click="isMobileOpen = false">
              {{ item.label }}
            </PageLink>
          </li>
        </ul> -->
        <ul class="list-unstyled gap-2 mb-0">
          <li v-for="item in menuItems" :key="item.label" class="w__item">
            <PageLink :to="item.link" class="text-decoration-none d-block text-title" @click="isMobileOpen = false">
              {{ item.label }}
            </PageLink>

            <ul v-if="item.children!.length > 0" class="position-absolute list-unstyled w__childmenu d-none">
              <li v-for="child in item.children">
                <PageLink :to="child.link" class="text-decoration-none">
                  {{ child.label }}
                </PageLink>
              </li>
            </ul>
          </li>
        </ul>

        <div class="gap-2 d-flex justify-content-end mb-1 mt-2" style="margin-right: 4px;">
          <a class="w__button text-decoration-none">Contact us <span>
              <IconMail />
            </span></a>
          <a class="w__button text-decoration-none w__registerbutton">Sign up
            <span>
              <ArrowUpRightFromCircle />
            </span>
          </a>
        </div>
      </nav>


    </div>
  </header>
</template>

<style scoped lang="scss">
.w {
  position: relative;
  z-index: 100;
  background: rgb(255, 255, 255, 0.6);
  padding: 0px !important;
  min-height: 66px !important;
  height: 66px;
  border-radius: 9999px;
  border: 1px solid #D9D9D9;
  backdrop-filter: blur(60px);

  width: 80%;
  margin: auto;

  @media (max-width: 768px) {
    width: 100%;
  }

  .container {
    padding: 0px;
    width: 100%;
  }

  &__content {
    padding: 12px 12px 12px 24px;
    min-height: 66px;
  }

  &__logo a {
    font-size: 24px;
    font-weight: 700;

    img {
      width: 130px;
      height: 36px;
    }
  }



  &__item {

    padding: 10px 16px 10px 16px;
    border-radius: 9999px;
    position: relative;

    @media (max-width: 768px) {
      padding: 0px;
      border-radius: 5px;
    }

    &:hover {
      background-color: rgba(255, 255, 255, 0.3);
    }

    &::after {
      content: "";
      position: absolute;
      top: 100%;
      left: 0;
      width: 100%;
      height: 20px;
    }

    &:hover ul {
      display: block !important;
    }

    a {
      color: var(--text-color-title);
      font-family: var(--font-title);
      font-weight: 500;
      font-size: 16px;
      line-height: 22px;

      &:hover a {
        color: var(--bs-primary);
        background-color: rgb(255, 255, 255, 0.3);
      }
    }

  }


  &__childmenu {
    z-index: 3;
    width: 200px;
    border-radius: 12px;
    padding: 4px;
    background: #FFFFFF;
    top: 53px;
    box-shadow: 0px 4px 10px 0px #17161A80;
    left: 0px;

    @media (max-width: 768px) {
      width: 100%;
    }

    li {
      padding: 8px 12px 8px 12px;
      border-radius: 8px;
      cursor: pointer;

      &:hover {
        background: #F1F1F1;
      }

      &:hover a {
        font-weight: 500;
      }

      a {
        font-weight: 400;
        line-height: 22px;
      }
    }

  }

  &__button {
    padding: 10px 15px;
    border-radius: 9999px;
    width: 132px;
    background: #EEEEEE;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;


    color: var(--text-color-title);
    font-family: var(--font-title);
    font-weight: 500;
    font-size: 16px;
    line-height: 22px;
    cursor: pointer;

    span {
      color: var(--text-color-title);
    }
  }

  &__registerbutton {
    width: 108px;
    color: #FFFFFF;
    background: linear-gradient(180deg, #7A1CAC 0%, #AC70FF 79.81%);

  }



  &__toggle {
    width: 30px;
    height: 30px;
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 0;
    color: var(--text-color-title);

    &:hover {
      color: var(--bs-primary);
    }
  }

  &__icon {
    width: 16px;
    transition: all 0.3s ease;
  }

  &__mobile {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #fff;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    display: none;
    z-index: 1000;
    border-radius: 5px;

    &.is-open {
      display: block;
    }

    .w__item {

      &:hover {
        background-color: rgba(224, 224, 224, 0.829);

      }
    }

    .w__item a {
      padding: 15px;


      // border-bottom: 1px solid var(--bs-border-color);

    }
  }
}
</style>
