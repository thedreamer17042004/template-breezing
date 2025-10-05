<script setup lang="ts">


interface Features {
    title: string
    description: string
    date: string
    tags: any[]
}

interface Props {
    title?: string
    features?: Features[]
}

const props = withDefaults(defineProps<Props>(), {})
</script>

<template>
    <div class="w s-section bg-secondary">
        <div class="w__pattern"></div>
        <!-- container -->
        <div class="w__container">
            <!-- Section Header -->
            <h2 class="w__title">{{ title }}</h2>

            <!-- Services Grid -->
            <div class="s-section__content">
                <div class="row g-sm-2 g-md-5 gy-2 w__row">
                    <div v-for="feature in features" :key="feature.title" class="col-12 col-md-6 col-lg-4 w__item">
                        <div class="w-card">
                            <div class="d-flex flex-column justify-content-between h-100">
                                <div class="w-card__content">
                                    <h3 class="w-card__title text-600">{{ feature.title }}</h3>
                                    <div class="mt-1 d-flex gap-2 mb-4">
                                        <a class="w-card__tags" v-for="tag in feature.tags" :key="tag">{{ tag }}</a>
                                    </div>
                                    <p class="w-card__desc text-400">{{ feature.description }}</p>
                                    <p class="w-card__date text-400">{{ feature.date }}</p>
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
    padding: 240px 100px 120px 100px;
    background-image: url('../../../public/upload/pattern_feature_02.png');
    background-size: cover;
    background-repeat: no-repeat;

    &__pattern {
        background-image: url('../../../public/upload/pattern_feature_01.png');
        background-size: cover;
        background-repeat: no-repeat;
        position: absolute;
        top: 0;
        height: 154px;
        left: 0;
        width: 100%;
    }

    @media (max-width: 768px) {
        padding-left: 20px;
        padding-right: 20px;

    }

    &__row {
        position: relative;



        &::before {
            content: "<"; // icon prev
            position: absolute;
            left: -30px;
            top: 50%;
            transform: translateY(-50%);
            font-size: 20px;
            color: #ffffff;
            cursor: pointer;


            border-radius: 9999px;
            padding: 13px;
            border: 1px solid #37353E;
            width: 40px;
            height: 40px;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        &::after {
            content: ">";
            position: absolute;
            right: -30px;
            top: 50%;
            transform: translateY(-50%);
            font-size: 20px;
            color: #ffffff;
            cursor: pointer;

            border-radius: 9999px;
            padding: 13px;
            border: 1px solid #37353E;
            width: 40px;
            height: 40px;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        @media (max-width: 768px) {

            &::before,
            &::after {
                display: none !important;
            }
        }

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
        text-align: center;
        letter-spacing: 0px;
        margin-bottom: 20px;

        @media (max-width: 768px) {
            font-size: 40px;
            line-height: 45px;
        }
    }


}

.w-card {
    padding: 8px 8px 32px 8px;
    border-radius: 12px;
    transition: transform 0.3s ease;
    margin-bottom: 32px;
    border: 1px solid #A9A9A9;
    position: relative;
    background: #FFFFFF;
    margin-top: 15px;
    min-height: 232px;




    &__tags {
        font-family: "Roboto", sans-serif;
        font-weight: 700;
        font-size: 14px;
        line-height: 20px;
        text-decoration: none;
        text-transform: uppercase;
        color: var(--text-color-title);

        padding: 6px 12px 6px 12px;
        border-radius: 999px;
        background-color: #EEEEEE;

    }


    &:hover {
        .w-card__title {
            color: #AD49E1;

        }
    }

    &__title {
        font-size: 20px;
        line-height: 28px;
        font-family: "Anton", sans-serif;
        font-weight: 400;
        margin-bottom: 16px;
        color: var(--text-color-title);
    }

    &__content {
        padding: 32px;
        padding-bottom: 10px;
    }

    &__desc {
        font-size: 16px;
        line-height: 22px;
        font-family: 'Roboto', sans-serif;
        color: #323038;
    }


    &__date {
        margin-top: 15px;
        font-size: 14px;
        line-height: 20px;
        font-family: 'Roboto', sans-serif;
        color: #79787E;
    }
}
</style>
