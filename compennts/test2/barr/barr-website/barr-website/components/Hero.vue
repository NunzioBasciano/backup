<template>
  <div class="b-hero component">
    <div class="b-container">
      <div class="grid-2-noBottom_sm-1">
        <div class="col-8_sm-12">
          <h1 class="hero-title title" v-html="content.title" />
          <p class="hero-content paragraph-2" v-html="content.description" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Hero',
  props: {
    content: {
      type: Object,
      default: null
    },
    col: {
      type: String,
      default: '4'
    }
  }
}
</script>

<style lang="scss" scoped>
.b-hero {
  padding: var(--space-xl) 0;
  @media #{$breakpoint-m} {
    padding: var(--space-2xl) 0;
  }

  .hero-title {
    position: relative;
    top: -6px;
    // font-weight: 700;
    margin-bottom: var(--space-m);
    @media #{$breakpoint-m} {
      margin-bottom: var(--space-xs);
    }
    text-wrap: balance;
  }
  .hero-content {
    color: $grey-500;
    text-wrap: balance;
  }
}
</style>
