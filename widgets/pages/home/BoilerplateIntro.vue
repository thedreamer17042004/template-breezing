<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  title?: string
  subtitle?: string
  description?: string
  buttonText?: string
  buttonLink?: string
  backgroundImage?: string
}

const props = withDefaults(defineProps<Props>(), {})

const heroStyle = computed(() => {
  const style: Record<string, string> = { }
  
  if (props.backgroundImage) {
    style.backgroundImage = `url(${props.backgroundImage})`
    style.backgroundSize = 'cover'
    style.backgroundPosition = 'center'
    style.backgroundRepeat = 'no-repeat'
  }
  
  return style
})
</script>

<template>
  <div class="w s-section" :style="heroStyle">
    <div class="container">
      <div class="w__content text-center">
        <div class="w__text">
          <h1 class="w__title text-700">{{ title }}</h1>
          <h2 v-if="subtitle" class="w__subtitle">{{ subtitle }}</h2>
          <p v-if="description" class="w__desc">{{ description }}</p>
          <div v-if="buttonText" class="w__actions">
            <PageLink :to="buttonLink" class="btn btn-primary btn-lg rounded-pill">
              {{ buttonText }}
            </PageLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.w {
  min-height: 60vh;
  padding: 64px 0;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 1;
  }

  &__content {
    position: relative;
    z-index: 2;
    max-width: 800px;
    margin: 0 auto;
  }

  &__title {
    font-size: 40px;
    margin-bottom: 16px;
    line-height: 1.2;
    color: var(--text-color-title);
    font-family: var(--font-title);
    
    @media (min-width: 768px) {
      font-size: 56px;
    }
  }
  
  &__subtitle {
    font-size: 20px;
    margin-bottom: 24px;
    color: var(--text-color-title);

    @media (min-width: 768px) {
      font-size: 24px;
    }
  }
  
  &__desc {
    font-size: 16px;
    line-height: 1.6;
    margin-bottom: 32px;
    color: var(--text-color-desc);
    
    @media (min-width: 768px) {
      font-size: 18px;
    }
  }
}
</style>
