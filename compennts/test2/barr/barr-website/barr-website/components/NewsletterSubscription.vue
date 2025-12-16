<template>
  <div class="newsletter-form">
    <h4 class="paragraph-2">
        {{ constant.NEWSLETTER.title }}
    </h4>
    <form @submit.prevent="subscribe">
      <div class="input-button-container">
        <div class="input-container">
          <input
            id="email"
            v-model="email"
            type="email"
            :class="{ 'input-error': emailError, 'input-filled': email }"
            class="email-input"
            required
            :placeholder="constant.NEWSLETTER.label"
            @input="validateEmail"
            @focus="isFocused = true"
            @blur="isFocused = false; email.length === 0 ? emailError = false : null"
          >
        </div>
        <button
          type="submit"
          :disabled="!email || emailError || isSubmitting"
          class="submit-button"
        >
          {{ constant.NEWSLETTER.subscriptionCta }}
        </button>
      </div>
    </form>

    <div :class="['message', { 'message-visible': messageVisible }]">
      {{ message }}
    </div>
  </div>
</template>

<script>
import { constants } from '@/constants/constants.js'

export default {
  name: 'NewsletterSubscription',
  data () {
    return {
      email: '',
      emailError: false,
      isSubmitting: false,
      message: '',
      messageVisible: false,
      isFocused: false,
      constant: constants
    }
  },
  methods: {
    validateEmail () {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!this.email || !emailPattern.test(this.email)) {
        this.emailError = true
      } else {
        this.emailError = false
      }
    },
    async subscribe () {
      try {
        this.isSubmitting = true
        const response = await this.$axios.post('/api/newsletter', {
          email: this.email
        })

        if (response.status === 200) {
          this.message = this.constant.NEWSLETTER.successMessage
          this.messageVisible = true
          this.isSubmitting = false
          this.email = ''

          setTimeout(() => {
            this.messageVisible = false
          }, 5000)
        } else {
          this.message = `${this.constant.NEWSLETTER.errorLabel} ${response.data.error}`
          this.messageVisible = true
          this.isSubmitting = false
          this.email = ''
          setTimeout(() => {
            this.messageVisible = false
          }, 5000)
        }
      } catch (error) {
        if (error.response) {
          this.message = `${this.constant.NEWSLETTER.errorLabel} ${error.response.data.error}`
        } else {
          this.message = `${this.constant.NEWSLETTER.errorLabel} ${error.message}`
        }
        this.messageVisible = true
        this.isSubmitting = false
        this.email = ''

        setTimeout(() => {
          this.messageVisible = false
        }, 5000)
      }
    }
  }
}
</script>

<style lang="scss" scoped>

h4 {
  @include fontsize(var(--step-0), var(--step-4));
  margin-bottom: var(--space-2xs);
}
.newsletter-form {
  margin-top: var(--space-m);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  position: relative;
}

.input-button-container {
  display: flex;
  align-items: flex-end;
  gap: var(--space-xs);
  margin-bottom: var(--space-s);
}

.input-container {
  width: 100%;
  position: relative;
}

.email-input {
  background-color: transparent;
  border: none;
  border-bottom: 1px solid $grey-middle;
  @include fontsize(var(--step-0), var(--step-6));
  outline: none;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
  width: 250px;

  &:focus-visible{
    border-bottom: 1px solid $black;
  }
  &.input-error {
    border-bottom: 1px solid #d50000;
  }
}

.submit-button {
  @include fontsize(var(--step-0), var(--step-6));
  background-color: transparent;
  border: none;
  cursor: pointer;
  box-sizing: border-box;
  position: relative;
  color: $black;
  font-family: $font-family-default;

  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    height: 1px;
    width: 100%;
    background-color: $black;
  }

  &:disabled {
    opacity: 0.2;
  }
}

.message {
  margin-top: var(--space-2xs);
  @include fontsize(var(--step--1), var(--step-5));
  opacity: 0;
  transition: opacity 0.3s ease, bottom 0.3s ease;
  position: absolute;
  bottom: -12px;
  color: $blue;
}

.message-visible {
  opacity: 1;
}

</style>
