<script setup lang="ts">
interface BreadcrumbItem {
  label: string
  href?: string
}

interface Props {
  items?: BreadcrumbItem[]
}

const props = withDefaults(defineProps<Props>(), {
  items: () => [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' }
  ]
})
</script>

<template>
  <nav class="w" aria-label="breadcrumb">
    <div class="container">
      <ol class="breadcrumb mb-0">
        <li 
          v-for="(item, index) in items" 
          :key="index"
          class="breadcrumb-item"
          :class="{ active: index === items.length - 1 }"
        >
          <PageLink v-if="item.href && index < items.length - 1" :href="item.href" class="text-decoration-none">
            {{ item.label }}
          </PageLink>
          <span v-else>{{ item.label }}</span>
        </li>
      </ol>
    </div>
  </nav>
</template>

<style scoped lang="scss">
.w {
  background: #f8f9fa;
  padding: 16px 0;
  border-bottom: 1px solid var(--bs-border-color);
}
</style>
