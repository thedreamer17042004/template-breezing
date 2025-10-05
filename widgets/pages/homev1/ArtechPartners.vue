<script setup lang="ts">

interface Partner {
    image: string
}

interface Props {
    title?: string
    subtitle?: string
    partners?: Partner[]
}

const props = withDefaults(defineProps<Props>(), {})
</script>

<template>
    <div class="w s-section bg-secondary w__rightside">
        <!-- container -->
        <div class="w__container">
            <!-- Section Header -->
            <div class="row justify-content-between gy-3">
                <div class="col-12 col-md-4 w__leftblock">
                    <h2 class="w__title">{{ title }}</h2>
                    <p class="w__subtitle">{{ subtitle }}</p>

                </div>
                <div class="col-12 col-md-8 s-section__content ">
                    <div class="row row-cols-md-5 g-4 row-cols-sm-2">
                        <div v-for="service in partners" :key="service.image" class=" w__item">
                            <div class="w-card">
                                <div style="width: 90%;height: 100%;">
                                    <img :src="service.image" style="object-fit: contain;width: 100%;height: 100%;" />

                                </div>
                            </div>
                        </div>
                    </div>
                </div>


            </div>

        </div>
    </div>
</template>

<style scoped lang="scss">
.w {
    position: relative;
    padding: 120px 100px 160px 100px;
    background: #FFFFFF;

    @media (max-width: 500px) {
        padding-top: 10px;

    }

    @media (max-width: 768px) {
        padding-left: 20px;
        padding-right: 20px;


        &__leftblock {
            max-width: 100% !important;
            margin-bottom: 20px;
        }

    }

    &__leftblock {
        max-width: 30%;
    }


    &__container {
        max-width: 1504px;
        margin: auto;

        position: relative;
    }

    &__title {
        color: var(--text-color-title);
        text-align: left;
        font-family: "Anton", sans-serif;
        font-size: 64px;
        font-weight: 400;
        line-height: 84px;
        letter-spacing: 0px;
        margin-bottom: 20px;

        @media (max-width: 768px) {
            font-size: 40px;
        }
    }

    &__subtitle {
        color: var(--text-color-title);
        text-align: left;
        font-family: "Roboto", sans-serif;
        font-size: 18px;
        font-weight: 400;
        line-height: 24px;
        font-style: normal;
        letter-spacing: 0px;

    }
}


.w-card {
    padding: 24px 20px 24px 20px;
    border-radius: 12px;
    border: 1px solid #D9D9D9;
    backdrop-filter: blur(10px);
    box-shadow: 0px 4px 30px 0px #0000001A;
    background-color: #FFFFFF;
    height: 132px;
    display: flex;
    align-items: center;
    justify-content: center;
}
</style>
