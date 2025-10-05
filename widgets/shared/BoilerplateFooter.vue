<script setup lang="ts">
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
    <div class="container">
      <div class="row">
        <!-- Company Info -->
        <div class="w__section col-12 col-md-6 col-lg-4">
          <PageLink to="/" class="w__title text-decoration-none text-title text-size-20 text-size-md-28 text-700">
            {{ companyName }}
          </PageLink>
        </div>

        <!-- Footer Links -->
        <div 
          v-for="section in footerSections ?? []" 
          :key="section.title"
          class="w__section col-12 col-md-6 col-lg-4"
        >
          <h4 class="w__subtitle text-size-18 text-600">{{ section.title }}</h4>
          <ul class="w__list list-unstyled m-0 p-0">
            <li v-for="link in section.links" :key="link.label" class="w__item">
              <PageLink :to="link.link" class="text-decoration-none text-size-14 text-400">
                {{ link.label }}
              </PageLink>
            </li>
          </ul>
        </div>
      </div>

      <!-- Copyright -->
      <div class="w__bottom text-center">
        <div class="w__copyright text-size-14 text-400">
          {{ copyrightText ?? `© ${new Date().getFullYear()} MyWebsite. All rights reserved.` }}
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.w {
  color: #fff;
  padding: 48px 0 24px;

  &__section {
    margin-bottom: 32px;

    @media (max-width: 768px) {
      margin-bottom: 24px;
      text-align: center;
    }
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
      color: rgba(255, 255, 255, 0.8);

      &:hover {
        color: var(--bs-primary);
        opacity: 1;
      }
    }

  }

  &__bottom {
    border-top: 1px solid var(--bs-border-color);
    padding-top: 24px;
  }

  &__copyright {
    color: rgba(255, 255, 255, 0.6);
    margin: 0;
  }
}
</style>
