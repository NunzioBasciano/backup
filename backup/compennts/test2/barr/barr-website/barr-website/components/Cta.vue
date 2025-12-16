<template>
  <div class="b-cta component" :class="[ bg ? `background-${ bg }` : '', { 'border' : setBorder }]">
    <div class="b-container">
      <div class="grid-3-spaceBetween_sm-1 contentainer-cta">
        <div v-for="(item, key) in content.grid" :key="key" class="col-4_sm-10">
          <h3 class="cta-title paragraph-2">
            {{ item.title }}
          </h3>
          <p class="cta-description paragraph-3">
            {{ item.description }}
          </p>
          <template v-if="item.cta">
            <Link
              class="paragraph-3"
              :cta="item.cta[0]"
            />
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Link from '@/components/UI/Link'

export default {
  name: 'Cta',
  components: {
    Link
  },
  props: {
    content: {
      type: Object,
      default: null
    },
    bg: {
      type: String,
      default: ''
    },
    setBorder: {
      type: Boolean,
      default: false
    }
  }
}
</script>

<style lang="scss">
.b-cta {
  padding: var(--space-l) 0;
  @media #{$breakpoint-m} {
    padding: var(--space-xl) 0;
  }

  .contentainer-cta {
    .cta-title {
      // font-weight: 700;
      margin-bottom: var(--space-2xs);
    }
    .cta-description {
      margin-bottom: var(--space-xs);
    }

    .cta-content {
      margin-bottom: var(--space-m);
      @media #{$breakpoint-m} {
        margin-bottom: 0;
      }
    }

  }
}
</style>
