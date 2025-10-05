<script setup lang="ts">
import IconMail from '../../../assets/svg/IconMail.vue'
import IconMailBox from '../../../assets/svg/IconMailBox.vue'
import IconMap from '../../../assets/svg/IconMap.vue'
import IconMapPin from '../../../assets/svg/IconMapPin.vue'
import IconGrid from '../../../assets/svg/IconGrid.vue'

interface CompanyValue {
  title: string
  description: string
  icon: string
}

interface Props {
  title?: string
  description?: string
  values?: CompanyValue[]
}

const props = withDefaults(defineProps<Props>(), {})
</script>

<template>
  <!-- HACK: s-section is styled at style.css and can use at other widgets -->
  <section class="w s-section bg-secondary">
    <div class="container">
      <!-- Header -->
      <h2 class="s-section__title">{{ title }}</h2>
      <p class="s-section__description" v-if="description">{{ description }}</p>

      <!-- Company Values -->
      <div class="s-section__content">

        <template v-if="values && values.length > 0">
          <h3 class="text-center mb-3">Our Values</h3>
          <div class="row">
            <div v-for="value in values" :key="value.title" class="col-12 col-md-6 col-lg-4">
              <div class="w-card text-center">
                <div class="w-card__icon">
                  <IconMail class="icon20 icon-stroke" v-if="value.icon == 'mail'" />
                  <IconMailBox class="icon20 icon-stroke" v-if="value.icon == 'mailbox'" />
                  <IconMap class="icon20 icon-stroke" v-if="value.icon == 'map'" />
                  <IconGrid class="icon20 icon-stroke" v-if="value.icon == 'grid'" />
                </div>
                <div class="w-card__content">
                  <h4 class="w-card__title">{{ value.title }}</h4>
                  <p class="w-card__desc">{{ value.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </template>

      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.w-card {
  background: white;
  padding: 32px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  margin-bottom: 32px;
  height: 100%;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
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

  &__content {
    .w-card__title {
      font-size: 20px;
      margin-bottom: 16px;
      color: var(--text-color-title);
    }

    .w-card__desc {
      font-size: 14px;
      line-height: 1.6;
      color: var(--text-color-desc);
    }
  }

  @media (max-width: 768px) {
    padding: 24px;
  }
}
</style>