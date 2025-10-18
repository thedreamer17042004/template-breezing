<script setup lang="ts">
import IconMailBox from '../../../assets/svg/IconMailBox.vue'
import IconMap from '../../../assets/svg/IconMap.vue'
import ArrowUpRightBigFromCircle from '../../../assets/svg/ArrowUpRightBigFromCircle.vue';
import IconMail from '../../../assets/svg/IconMail.vue';
import ArrowUpRightFromCircle from '../../../assets/svg/ArrowUpRightFromCircle.vue';

interface Service {
    title: string
    description: string
    icon: string
    img: string,
    imgHover: string
}

interface Props {
    title?: string
    subtitle?: string
    services?: Service[]
}

const props = withDefaults(defineProps<Props>(), {})
</script>

<template>
    <div class="w s-section bg-secondary ">
        <!-- container -->
        <div class="w__pattern"></div>
        <div class="w__container ">
            <div class="w__rightside"></div>
            <!-- Section Header -->
            <div class="row justify-content-between gy-3">
                <div class="col-12 col-md-4 w__leftblock">
                    <h2 class="w__title">{{ title }}</h2>
                    <p class="w__subtitle">{{ subtitle }}</p>
                    <div class="d-flex gap-3 mt-5">
                        <a class="w__btn">Our service <span style="margin-left: 5px;">
                                <ArrowUpRightFromCircle />
                            </span></a>
                        <a class="w__btn w__btncontact">Contact <span style="margin-left: 5px;">
                                <IconMail />
                            </span></a>
                    </div>
                </div>
                <div class="col-12 col-md-8 s-section__content w__rightblock ">
                    <div class="row g-sm-3 g-md-3 gy-3">
                        <div v-for="service in services" :key="service.title" class="col-12 col-md-6 col-lg-4 w__item">
                            <div class="w-card">
                                <div>
                                    <img :src="service.icon" />
                                </div>

                                <h2 class="w-card__title">{{ service.title }}</h2>
                                <p class="w-card__description">{{ service.description }}</p>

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
    background: #FFFFFF;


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
        position: relative;
        z-index: 100;
    }

    &__rightblock{
        position: relative;
        z-index: 100;
    }

    &__rightside {
        background-image: url('../../../public/upload/whatwedo.png');
        background-position: right center;
        background-repeat: no-repeat;
        position: absolute;
        top: -36px;
        width: 100%;
        height: 129%;
        z-index: 3;

        @media (max-width: 768px) {
            background-image: url('');


        }
    }

    &__btn {
        background: linear-gradient(180deg, #B429FE 0%, #AC70FF 79.81%);
        box-shadow: 0px 1px 2px 0px #0000000D;
        color: #FFFFFF;
        cursor: pointer;
        padding: 20px 32px 20px 32px;
        border-radius: 999px;


        font-family: "Roboto", sans-serif;
        font-weight: 500;
        font-size: 16px;
        line-height: 22px;
        text-decoration: none;
        min-height: 62px;

        &:hover {
            background: linear-gradient(180deg, #B429FE 0%, #AC70FF 79.81%);
            box-shadow: 0px 1px 2px 0px #0000000D;
            color: #FFFFFF;
        }
    }

    &__btncontact {
        background: #EEEEEE;
        color: var(--text-color-title);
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

    &__pattern {
        background-image: url("../../../public/upload/Pattern.png");
        background-size: cover;
        position: absolute;
        top: 0;
        width: 100%;
        height: 96px;
        left: 0;

    }
}



.w-card {
    padding: 32px;
    border: 1px solid #D9D9D9;
    backdrop-filter: blur(40px);
    background: #FFFFFF1A;
    border-radius: 12px;
    min-height: 290px;

    isolation: isolate;
    /* để không bị đè layer */



    &:hover {
        // backdrop-filter: blur(10px);
        // border: 1px solid transparent;
        // border-image: linear-gradient(180deg, #B429FE 0%, #AC70FF 79.81%);
        // border-image-slice: 1;
        // box-shadow: 0px 4px 30px 0px #0000001A;
        // border-radius: 12px;

        &::before {
            content: "";
            position: absolute;
            inset: 0;
            border-radius: inherit;
            padding: 1px;
            /* độ dày border */
            background: linear-gradient(180deg, #B429FE 0%, #AC70FF 79.81%);
            -webkit-mask:
                linear-gradient(#fff 0 0) content-box,
                linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            mask-composite: exclude;
            z-index: -1;
        }
    }

    &__title {
        margin-top: 10px;
        margin-bottom: 10px;
        color: var(--text-color-title);
        font-family: "Anton", sans-serif;
        font-size: 20px;
        font-weight: 400;
        line-height: 28px;
        letter-spacing: 0px;
    }

    &__description {
        color: var(--text-color-title);
        font-family: "Roboto", sans-serif;
        font-size: 16px;
        font-weight: 400;
        line-height: 22px;
        letter-spacing: 0px;
    }


}

.w__item:nth-child(2) {
    min-height: 318px !important;
    // margin-top: -14px;
    // margin-bottom: -14px;
    margin-top: 0px;

    @media (max-width: 768px) {
        min-width: auto;
        margin-top: 1rem !important;

    }

    .w-card {
        height: 100%;
    }
}
</style>
