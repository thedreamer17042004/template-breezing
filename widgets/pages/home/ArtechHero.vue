<script setup lang="ts">
import { computed } from 'vue'
import ArtechHeader from '../../shared/ArtechHeader.vue'
import ArrowUpRightFromCircle from '../../../assets/svg/ArrowUpRightFromCircle.vue';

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
  const style: Record<string, string> = {}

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
      <ArtechHeader />
      <div class="w__content text-center">
        <div class="w__text">
          <p v-if="title" class="w__title">{{ title }}</p>
          <p v-if="subtitle" class="w__title">{{ subtitle }}</p>
          <div v-if="buttonText" class="w__actions s-text">
            <PageLink :to="buttonLink" class="rounded-pill">
              {{ buttonText }}
              <ArrowUpRightFromCircle />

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


  &__title {
    font-weight: 400;
    font-size: 64px;
    line-height: 84px;
    color: #FFFFFF;
    font-family: "Anton", sans-serif;
    white-space: nowrap;
    letter-spacing: 0px;

    @media (max-width: 768px) {
      white-space: wrap;
      font-size: 40px;
      line-height: 70px;
    }
  }

  &__content {
    position: relative;
    z-index: 2;
    max-width: 800px;
    margin: 0 auto;
    margin-top: 120px;
    min-width: 1040px;

    @media (max-width: 768px) {
      min-width: 1px;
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

  &__actions {
    margin-top: 50px;
    display: flex;
    align-items: center;
    justify-content: center;

    a {
      width: 233px;
      height: 63px;
      border-radius: 9999px;
      background: linear-gradient(180deg, #7A1CAC 0%, #AC70FF 79.81%);
      box-shadow: 0px 1px 2px 0px #0000000D;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #FFFFFF;
      text-decoration: none;
      gap: 3px;

    }
  }
}
</style>
