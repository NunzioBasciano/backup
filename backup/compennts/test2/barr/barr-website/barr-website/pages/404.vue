<template>
  <div class="b-404 component border">
    <div class="b-container">
      <div class="grid-2_sm-1">
        <div class="col-4_sm-12">
          <h1 class="hero-title">
            {{ content.title }}
          </h1>
        </div>
        <div class="col-4_sm-12">
          <p class="paragraph-2" v-html="content.description" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { constants } from '@/constants/constants.js'

export default {
  name: 'Page404',
  async asyncData ({ $content }) {
    const content = await $content('404').fetch()
    return {
      content
    }
  },
  data () {
    return {
      content: null,
      constant: constants
    }
  }
}
</script>

<style lang="scss" scoped>
.b-404 {
  padding: var(--space-m) 0;
  @media #{$breakpoint-m} {
    padding: var(--space-l) 0;
  }
  .hero-title {
    // font-weight: 700;
    @include fontsize(var(--step-9), var(--step-10));
  }
}
</style>
