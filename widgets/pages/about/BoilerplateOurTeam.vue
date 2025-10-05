<script setup lang="ts">
interface TeamMember {
  name: string
  position: string
  image: string
  bio: string
}

interface Props {
  title?: string
  teamMembers?: TeamMember[]
}

const props = withDefaults(defineProps<Props>(), {})
</script>

<template>
  <!-- HACK: s-section is styled at style.css and can use at other widgets -->
  <section class="w s-section bg-white">
    <div class="container">
      <!-- Header -->
      <h2 class="s-section__title">{{ title }}</h2>

      <!-- Team Grid -->
      <div class="s-section__content">
        <template v-if="teamMembers && teamMembers.length > 0">
          <div class="row">
            <div 
              v-for="member in teamMembers" 
              :key="member.name"
              class="col-12 col-md-6 col-lg-3"
            >
              <div class="w-team-card">
                <div class="w-team-card__image">
                  <img :src="member.image" :alt="member.name" />
                </div>
                <div class="w-team-card__content text-center">
                  <h4 class="w-team-card__name">{{ member.name }}</h4>
                  <p class="w-team-card__position">{{ member.position }}</p>
                  <p class="w-team-card__bio">{{ member.bio }}</p>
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
// Team card component
.w-team-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  margin-bottom: 32px;
  height: 100%;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }

  &__image {
    width: 100%;
    height: 250px;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .w-team-card:hover & img {
      transform: scale(1.05);
    }
  }

  &__content {
    padding: 24px;
  }

  &__name {
    font-size: 20px;
    margin-bottom: 8px;
    color: var(--text-color-title);
  }

  &__position {
    font-size: 16px;
    margin-bottom: 16px;
    color: var(--bs-primary);
  }

  &__bio {
    font-size: 14px;
    line-height: 1.6;
    color: var(--text-color-desc);
  }
}
</style>
