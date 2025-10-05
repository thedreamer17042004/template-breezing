<script setup lang="ts">
import { ref, onMounted, nextTick, reactive, onUnmounted } from 'vue'
import { useI18n } from '#imports'
import IconGrid from '../../../assets/svg/IconGrid.vue'
import IconChevronLeft from '../../../assets/svg/IconChevronLeft.vue'
import IconChevronRight from '../../../assets/svg/IconChevronRight.vue'

interface Props {
  title?: string
  buttonText?: string
  tagKeys?: string[]
  maxItems?: number
}

defineOptions({
  head: () => ({
    script: [
      { src: 'https://unpkg.com/embla-carousel/embla-carousel.umd.js', type: 'text/javascript', tagPosition: 'bodyClose' },
      { src: 'https://unpkg.com/embla-carousel-wheel-gestures/dist/embla-carousel-wheel-gestures.umd.js', type: 'text/javascript', tagPosition: 'bodyClose' },
    ]
  })
})

const props = withDefaults(defineProps<Props>(), {})

const items = ref<any[]>([])
const listLoading = ref(false)
const firstLoading = ref(true)
const pageCount = ref(1)

async function load() {
  // NOTE backend dev will call api here
  items.value = [
    { id: '1', name: 'Ha Long Bay Cruise', description: 'Experience stunning limestone karsts', image: 'https://placehold.co/600x400', price: 'From $89', category: 'Cruise' },
    { id: '2', name: 'Hoi An Ancient Town', description: 'Discover UNESCO World Heritage site', image: 'https://placehold.co/600x400', price: 'From $45', category: 'Cultural' },
    { id: '3', name: 'Sapa Trekking', description: 'Trek through terraced rice fields', image: 'https://placehold.co/600x400', price: 'From $65', category: 'Adventure' },
    { id: '4', name: 'Mekong Delta Tour', description: 'Explore floating markets', image: 'https://placehold.co/600x400', price: 'From $55', category: 'Cultural' },
    { id: '5', name: 'Ha Long Bay Cruise', description: 'Experience stunning limestone karsts', image: 'https://placehold.co/600x400', price: 'From $89', category: 'Cruise' },
    { id: '6', name: 'Hoi An Ancient Town', description: 'Discover UNESCO World Heritage site', image: 'https://placehold.co/600x400', price: 'From $45', category: 'Cultural' },
    { id: '7', name: 'Sapa Trekking', description: 'Trek through terraced rice fields', image: 'https://placehold.co/600x400', price: 'From $65', category: 'Adventure' },
    { id: '8', name: 'Mekong Delta Tour', description: 'Explore floating markets', image: 'https://placehold.co/600x400', price: 'From $55', category: 'Cultural' }
  ]
}


const emblaNode = ref<HTMLElement>()
const canScrollLeft = ref(false)
const canScrollRight = ref(false)

function updateButtonStatus() {
  if (embla) {
    canScrollLeft.value = embla.canScrollPrev()
    canScrollRight.value = embla.canScrollNext()
  }
}

declare var EmblaCarousel: any
declare var EmblaCarouselWheelGestures: any

let embla: any = null

onMounted(() => {
  const options = {
    loop: false,
    align: 'start',
    watchSlides: false,
    breakpoints: {
      '(max-width: 568px)': { dragFree: false }
    }
  }
  embla = EmblaCarousel(emblaNode.value, options, [EmblaCarouselWheelGestures()])

  if (embla) {
    embla.on('select', () => {
      updateButtonStatus()
    })
    updateButtonStatus()
  }
})

onUnmounted(() => {
  if (embla) {
    embla.destroy()
  }
})

await load()
</script>

<template>
  <!-- HACK: s-section is styled at style.css and can use at other widgets -->
  <div class="w s-section bg-white">
    <div class="container">
      <!-- Section Title -->
      <h2 class="s-section__title">{{ title }}</h2>

      <!-- Products Carousel -->
      <div class="s-section__content">
        <div class="w__carousel">
        <div class="w-embla" ref="emblaNode">
          <div class="w-embla__container">
            <div v-for="(product, index) in items" :key="product.id" class="w-embla__slide">

              <!-- s-product-card will be styled by css in assets/style.css to reuse -->
              <PageLink to="#" class="s-product-card">
                <div class="s-product-card__image">
                  <img :src="product.image" :alt="product.name" />
                </div>
                <div class="s-product-card__content">
                  <div class="s-product-card__category">{{ product.category }}</div>
                  <h3 class="s-product-card__title">{{ product.name }}</h3>
                  <p class="s-product-card__description">{{ product.description }}</p>
                  <div class="s-product-card__price">{{ product.price }}</div>
                </div>
              </PageLink>
            </div>
          </div>
        </div>

        <button v-if="canScrollLeft" @click="embla?.scrollPrev()"
          class="btn btn-outline-secondary rounded-circle btn-sm w__nav is-prev" aria-label="Previous items">
          <IconChevronLeft class="icon14" />
        </button>

        <button v-if="canScrollRight" @click="embla?.scrollNext()"
          class="btn btn-outline-secondary rounded-circle btn-sm w__nav is-next" aria-label="Next items">
          <IconChevronRight class="icon14" />
        </button>
        </div>

        <!-- Explore All Link -->
        <div class="w__footer text-center">
          <PageLink to="/search" class="btn btn-outline-primary d-block d-md-inline-block">
            {{ buttonText }}
            <IconChevronRight class="icon16 icon-stroke" />
          </PageLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.w {
  position: relative;

  &__carousel {
    margin-bottom: 32px;
    position: relative;

    @media (max-width: 768px) {
      margin-bottom: 24px;
    }

    .w__nav {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      z-index: 10;
      display: none;

      &.is-prev {
        left: -16px;
        transform: translateX(-100%);
      }

      &.is-next {
        right: -16px;
        transform: translateX(100%);
      }

      @media (min-width: 768px) {
        display: inline-block;
      }
    }
  }
}

.w-embla {
  overflow: hidden;

  &__container {
    display: flex;
    grid-column-gap: 12px;
  }

  &__slide {
    flex: 0 0 85%;

    @media (min-width: 768px) {
      flex: 0 0 calc(33.333333% - 24px / 3);
    }

    @media (min-width: 1200px) {
      flex: 0 0 calc(25% - 36px / 4);
    }
  }
}
</style>