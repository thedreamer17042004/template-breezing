<script setup lang="ts">
import { ref } from 'vue'
import IconMenu from '../../assets/svg/IconMenu.vue'
import IconClose from '../../assets/svg/IconClose.vue'

interface MenuItem {
  label: string
  link: string
}

interface Props {
  logoText?: string
  menuItems?: MenuItem[]
}

defineProps<Props>()

const isMobileOpen = ref(false)

const toggleMobile = () => {
  isMobileOpen.value = !isMobileOpen.value
}
</script>

<template>
  <header class="w">
    <div class="container">
      <div class="w__content d-flex align-items-center justify-content-between">
        <!-- Logo -->
        <div class="w__logo">
          <PageLink to="/" class="text-decoration-none text-title">{{ logoText }}</PageLink>
        </div>

        <!-- Desktop Navigation -->
        <nav class="w__nav d-none d-md-flex">
          <ul class="list-unstyled d-flex gap-4 mb-0">
            <li v-for="item in menuItems" :key="item.label" class="w__item">
              <PageLink :to="item.link" class="text-decoration-none">
                {{ item.label }}
              </PageLink>
            </li>
          </ul>
        </nav>

        <!-- Mobile Toggle -->
        <button class="w__toggle d-md-none" @click="toggleMobile" :aria-expanded="isMobileOpen">
          <IconMenu v-if="!isMobileOpen" class="w__icon" />
          <IconClose v-else class="w__icon" />
        </button>
      </div>

      <!-- Mobile Navigation -->
      <nav class="w__mobile d-md-none" :class="{ 'is-open': isMobileOpen }">
        <ul class="list-unstyled mb-0">
          <li v-for="item in menuItems" :key="item.label" class="w__item">
            <PageLink :to="item.link" class="text-decoration-none d-block text-title" @click="isMobileOpen = false">
              {{ item.label }}
            </PageLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped lang="scss">
.w {
  background: #fff;
  position: relative;

  &__content {
    padding: 16px 0;
    min-height: 60px;
  }

  &__logo a {
    font-size: 24px;
    font-weight: 700;
  }

  &__item a {
    /*
      HACK can use text-title class to set color and font-family for title
      example: <PageLink :to="item.link" class="text-decoration-none text-title">
    */
    color: var(--text-color-title);
    font-family: var(--font-title);

    /*
      HACK can use text-500, text-600, text-700, text-800, text-900 class to set font-weight
      example: <PageLink :to="item.link" class="text-decoration-none text-title text-500">
    */
    font-weight: 500;


    &:hover a {
      color: var(--bs-primary);
    }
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

    &.is-open {
      display: block;
    }

    .w__item a {
      padding: 16px 32px;
      border-bottom: 1px solid var(--bs-border-color);
    }
  }
}
</style>
