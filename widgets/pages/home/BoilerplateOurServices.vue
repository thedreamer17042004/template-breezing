<script setup lang="ts">
import IconMailBox from '../../../assets/svg/IconMailBox.vue'
import IconMap from '../../../assets/svg/IconMap.vue'

interface Service {
  title: string
  description: string
  icon: string
}

interface Props {
  title?: string
  subtitle?: string
  services?: Service[]
}

const props = withDefaults(defineProps<Props>(), { })
</script>

<template>
  <!-- HACK: s-section is styled at style.css and can use at other widgets -->
  <div class="w s-section bg-secondary">
    <div class="container">
      <!-- Section Header -->
      <h2 class="s-section__title">{{ title }}</h2>
      <p v-if="subtitle" class="s-section__description">{{ subtitle }}</p>

      <!-- Services Grid -->
      <div class="s-section__content">
        <div class="row">
        <div v-for="service in services" :key="service.title" class="col-12 col-md-6 col-lg-3">
          <div class="w-card text-center">
            <div class="w-card__icon">
              <IconMap class="icon20 icon-stroke" v-if="service.icon == 'map'" />
              <IconMailBox class="icon20 icon-stroke" v-if="service.icon == 'mailbox'" />
            </div>
            <div class="w-card__content">
              <h3 class="w-card__title text-600">{{ service.title }}</h3>
              <p class="w-card__desc text-400">{{ service.description }}</p>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.w-card {
  padding: 32px;
  border-radius: 8px;
  transition: transform 0.3s ease;
  height: 100%;
  margin-bottom: 32px;

  &:hover {
    transform: translateY(-5px);
  }

  &__icon {
    width: 80px;
    height: 80px;
    background: var(--bs-primary);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 24px;
    color: var(--bs-white);

    &:hover {
      color: var(--bs-primary);
      background: var(--bs-white);
    }
  }

  &__title {
    font-size: 20px;
    margin-bottom: 16px;
    color: var(--text-color-title);
  }

  &__desc {
    font-size: 14px;
    line-height: 1.6;
    color: var(--text-color-desc);
  }
}
</style>
