<template>
  <div class="b-content-single-blog component border">
    <div class="b-container">
      <div class="grid-2-noBottom_sm-1">
        <div class="col-4_sm-12">
          <div class="sidebar-single-blog">
            <div v-for="(item, key) in content.author" :key="key" class="grid-noBottom-2_sm-1">
              <Avatar :item="item" />
            </div>
          </div>
        </div>
        <div class="col-8_sm-12">
          <div class="content-single-blog">
            <nuxt-content :document="content" class="grid" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Avatar from '@/components/UI/Avatar'

export default {
  name: 'BlogSinglePage',
  components: {
    Avatar
  },
  props: {
    content: {
      type: Object,
      default: null
    }
  }
}
</script>

<style lang="scss">
.b-content-single-blog {
  .sidebar-single-blog {
    position: sticky;
    top: var(--space-xl);
    padding: var(--space-m) 0;
    @media #{$breakpoint-m} {
      padding: var(--space-l) 0;
    }

    ul {
      margin-bottom: var(--space-m);
      .paragraph-2 {
        margin-bottom: var(--space-2xs);
      }
      .paragraph-3 {
        color: $grey;
      }
      li {
        padding: rem(2);
      }
    }
  }
  .content-single-blog {
    padding: var(--space-m) 0;
    @media #{$breakpoint-m} {
      padding: var(--space-l) 0;
    }

    hr {
      margin: rem(50) rem(10) rem(100);
      display: inline-block;
      width: rem(8);
      height: rem(8);
      background-color: rgba($grey-middle, 0.5);
      border: none;
      border-radius: 50%;
    }

    h4 {
      @include fontsize(var(--step-4), var(--step-6));
      // font-weight: 700;
      margin-bottom: var(--space-m);
      @media #{$breakpoint-m} {
        margin-bottom: var(--space-xs);
      }
    }

    h5 {
      @include fontsize(var(--step-2), var(--step-5));
      @media #{$breakpoint-m} {
        @include fontsize(var(--step-3), var(--step-6));
      }
      // font-weight: 700;
      margin-bottom: var(--space-m);
      @media #{$breakpoint-m} {
        margin-bottom: var(--space-xs);
      }
    }

    p {
      margin-bottom: var(--space-m);
      @media #{$breakpoint-m} {
        margin-bottom: var(--space-xs);
      }
    }

    em {
      font-style: italic;
      color: $grey;
    }

    ul, ol {
      margin-left: var(--space-m);
      margin-bottom: var(--space-m);
      .paragraph-2 {
        margin-bottom: var(--space-2xs);
      }
      .paragraph-3 {
        color: $grey;
      }
      li {
        padding: rem(2);
      }
    }

    ul {
      list-style: disc;
    }
    ol {
      list-style: decimal;
    }
  }
}
</style>
