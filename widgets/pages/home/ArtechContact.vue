<script setup lang="ts">
import { ref, reactive } from 'vue'
import ArrowSend from '../../../assets/svg/ArrowSend.vue'

interface Props {
    title?: string
    formID?: string
    submitButtonText?: string
    successMessage?: string
}

const props = withDefaults(defineProps<Props>(), {})

// Form state
const formModel = reactive({
    formID: props.formID,
    name: '',
    email: '',
    phone: '',
    message: ''
})

const formErrors = ref<Record<string, string>>({})
const submitLoading = ref(false)
const errorMsg = ref('')

const isSuccess = ref(false)

const handleSubmit = async () => {
    submitLoading.value = true
    isSuccess.value = false

    try {
        // NOTE: Frontend dev will implement API call here
        // Example: const response = await $api('/form-contact', { method: 'POST', body: formModel })

        // Simulate API call for demo
        await new Promise(resolve => setTimeout(resolve, 1000))

        isSuccess.value = true
        resetForm()
    } catch (error) {
        console.error('Form submission error:', error)
    } finally {
        submitLoading.value = false
    }
}

const resetForm = () => {
    formModel.name = ''
    formModel.email = ''
    formModel.phone = ''
    formModel.message = ''
    formErrors.value = {}
}
</script>

<template>
    <div class="w">
        <div class="w__container">
            <div class="w__wrap">
                <div class="w__substract"></div>
                <div class="w__form">

                    <h2 v-if="title" class="w__title text-left text-title"> {{ title }} </h2>

                    <div v-if="isSuccess" class="text-center">
                        {{ successMessage }}
                    </div>

                    <form v-else @submit.prevent="handleSubmit" class="mt-4">
                        <div class="row g-3">
                            <div class="col-md-12">
                                <label for="message" class="form-label">Name</label>
                                <br />
                                <!-- 
                                <form-input class="my-custom"  v-model="formModel.name" type="text"
                                    placeholder="Enter your name" :error="formErrors['name']" /> -->
                                <input type="text" placeholder="JohnNguyen" value="JohnNguyen" class="form-input">
                            </div>

                            <div class="col-md-12">
                                <label for="message" class="form-label">Phone number</label>

                                <!-- <form-input  v-model="formModel.email" type="email"
                                    placeholder="Enter your email" :error="formErrors['email']" /> -->
                                <input type="text" placeholder="+84 938273718" value="+84 938273718" class="form-input">

                            </div>

                            <div class="col-12">
                                <label for="message" class="form-label">Email Address</label>

                                <input type="text" placeholder="JohnNguyen@gmail.com" value="JohnNguyen@gmail.com"
                                    class="form-input">

                                <!-- <form-input  v-model="formModel.phone" type="tel"
                                    placeholder="Enter your phone number" :error="formErrors['phone']" /> -->
                            </div>

                            <div class="col-12">
                                <!-- HACK can custom label tag instead of using label prop -->
                                <label for="message" class="form-label">Message</label>
                                <!-- <form-textarea v-model="formModel.message" placeholder="Enter your message" rows="5"
                                    :error="formErrors['message']" /> -->
                                <textarea name="" id="" rows="3" placeholder="Message"
                                    class="w-100 textarea-input"></textarea>

                            </div>

                            <div class="col-12 mt-4">
                                <div class="d-flex gap-2 align-items-end">
                                    <label for="checkbox" class="">
                                        <input type="checkbox" class="form-checkbox" checked />
                                    </label>
                                    <span class="w__signupbtn">Sign up to receive email updates from Artech</span>
                                </div>

                            </div>

                            <div class="col-12 text-left mt-4">
                                <button type="submit" class="w__btnsubmit d-flex gap-2 align-items-center"
                                    :disabled="submitLoading">
                                    <span v-if="!submitLoading">{{ submitButtonText }}</span>
                                    <!-- <span v-else>Sending...</span> -->
                                    <ArrowSend />

                                </button>

                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
.w {
    background-image: url('../../../public/upload/contact-bg.png');
    background-repeat: no-repeat;
    background-size: cover;
    padding: 120px 100px 120px 60px;


    @media (max-width: 768px) {
        padding-left: 20px;
        padding-right: 20px;
    }

    &__wrap {
        background: #00000099;
        backdrop-filter: blur(50px);
        display: flex;
        justify-content: space-between;
        gap: 40px;
        margin: 0 auto;
        border-radius: 30px;
        // max-width: 900px;
        padding: 40px;
    }

    &__substract {
        background-image: url('../../../public/upload/substract-contact.png');
        background-repeat: no-repeat;
        background-size: 90%;
        display: flex;
        flex-basis: 100%;

        @media (max-width: 768px) {
            display: none;

        }
    }

    &__btnsubmit {
        background: linear-gradient(180deg, #7A1CAC 0%, #AC70FF 79.81%);
        box-shadow: 0px 1px 2px 0px #0000000D;
        border-radius: 999px;
        padding: 20px 32px 20px 32px;
        border: none;
        display: flex;
        align-items: center;
        gap: 3px;


        span {
            color: white;
            font-family: "Roboto", sans-serif;
            font-size: 16px;
            line-height: 22px;
            font-weight: 500;
        }
    }

    &__container {
        max-width: 1504px;
        margin: auto;
        position: relative;
    }

    &__signupbtn {
        font-size: 16px;
        line-height: 22px;
        font-family: "Roboto", sans-serif;
        font-weight: 500;
        color: white;
        letter-spacing: 0px;
    }

    &__form {



        // padding: 48px;
        // border-radius: 8px;
        // box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    &__title {
        font-family: "Anton", sans-serif;
        color: white;
        font-size: 64px;
        font-weight: 400;
        line-height: 84px;

        @media (max-width: 768px) {
            font-size: 40px;
            line-height: 50px;
            
        }
    }
}

.form-label {
    color: white !important;
    font-family: "Roboto", sans-serif;
    font-weight: 700;
    font-size: 14px;
    line-height: 20px;
    letter-spacing: 0px;
    margin-top: 10px;
}

.form-input {
    background-color: transparent;
    border: none;

    width: 100%;
    padding: 10px 10px;
    padding-left: 0px;
    color: white;
    outline: none;
    border-bottom: 1px solid #A9A9A9
}

.textarea-input {
    background: none;
    border: none;
    outline: none;
    resize: none;
    border-bottom: 2px solid #AD49E1
}

.form-checkbox {
    background: #AD49E1;
    width: 15px;
    height: 15px;

    accent-color: #AD49E1;
    border: 1px solid #AD49E1;


}
</style>