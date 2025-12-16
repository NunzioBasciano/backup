<template>
  <div class="b-download component" :class="[ bg ? `background-${ bg }` : '', { 'border' : setBorder }]">
    <div class="b-container">
      <div class="grid-3_sm-1 contentainer-list">
        <div v-for="(item, key) in content.grid" :key="key" class="col-3_sm-10" :data-push-left="`off-${item.pushLeft}_sm-0`" data-push-right="off-1_sm-0">
          <h3 class="list-title paragraph-2">
            {{ item.title }}
          </h3>
          <p class="list-description paragraph-3">
            {{ item.description }}
          </p>
          <template v-if="item.cta">
            <Link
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
  name: 'Download',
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
.b-download {
  padding: var(--space-l) 0;
  @media #{$breakpoint-m} {
    padding: var(--space-xl) 0;
  }

  .contentainer-list {
    .list-title {
      margin-bottom: var(--space-xs);
      padding-bottom: var(--space-2xs);
      border-bottom: 1px solid $grey;
    }

    .list-description {
      color: $grey;
      margin-bottom: var(--space-s);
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
