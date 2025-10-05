<script setup lang="ts">
import { ref, reactive } from 'vue'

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
    <div class="container">
      <div class="w__form bg-white">

        <h2 v-if="title" class="w__title text-center text-title"> {{ title }} </h2>
        
        <div v-if="isSuccess" class="text-center">
          {{ successMessage }}
        </div>

        <form v-else @submit.prevent="handleSubmit">
          <div class="row g-3">
            <div class="col-md-6">
              <form-input
                label="Name"
                v-model="formModel.name"
                type="text"
                placeholder="Enter your name"
                :error="formErrors['name']"
              />
            </div>

            <div class="col-md-6">
              <form-input
                label="Email"
                v-model="formModel.email"
                type="email"
                placeholder="Enter your email"
                :error="formErrors['email']"
              />
            </div>

            <div class="col-12">
              <form-input
                label="Phone"
                v-model="formModel.phone"
                type="tel"
                placeholder="Enter your phone number"
                :error="formErrors['phone']"
              />
            </div>

            <div class="col-12">
              <!-- HACK can custom label tag instead of using label prop -->
              <label for="message" class="form-label">Message *</label>
              <form-textarea
                v-model="formModel.message"
                placeholder="Enter your message"
                rows="5"
                :error="formErrors['message']"
              />
            </div>

            <div class="col-12 text-center">
              <button 
                type="submit" 
                class="btn btn-primary btn-lg"
                :disabled="submitLoading"
              >
                <span v-if="!submitLoading">{{ submitButtonText }}</span>
                <span v-else>Sending...</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.w {
  padding: 48px;

  &__form {
    max-width: 600px;
    margin: 0 auto;
    padding: 48px;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }

  &__title {
    font-size: 32px;
    margin-bottom: 32px;
  }
}
</style>