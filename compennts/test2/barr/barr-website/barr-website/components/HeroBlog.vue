<template>
  <div class="b-hero component border">
    <div class="b-container">
      <div class="grid-2-noBottom_sm-1">
        <div class="col-8_sm-12" data-push-left="off-4_sm-0">
          <h1 class="hero-title title" v-html="content.title" />
          <div class="description grid-2-middle-noBottom_sm-1">
            <span class="col-6_md-12_sm-12 date paragraph-4">{{ content.date }}</span>
            <ul class="col-6_md-12_sm-12 tags paragraph-5">
              <li v-for="(tag, k) in content.tags" :key="k">
                <nuxt-link :to="`/blog/tag/${tag}`">
                  <span>{{ tag }}</span>
                </nuxt-link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HeroBlog',
  props: {
    content: {
      type: Object,
      default: null
    }
  }
}
</script>

<style lang="scss" scoped>
.b-hero {
  padding: var(--space-m) 0;
  @media #{$breakpoint-m} {
    padding: var(--space-l) 0;
  }
  background-color: $white;

  .hero-title {
    position: relative;
    top: -6px;
    text-wrap: balance;
    // font-weight: 700;
    margin-bottom: var(--space-m);
    @media #{$breakpoint-m} {
      margin-bottom: var(--space-xs);
    }
  }
  .description {
    .date {
      color: $grey;
      margin-bottom: var(--space-xs);
      @media #{$breakpoint-l} {
        margin-bottom: 0;
      }
    }
    .tags {
      display: flex;
      gap: var(--space-xs);
      @media #{$breakpoint-l} {
        gap: var(--space-s);
      }
      li {
        display: inline-flex;
        background-color: #CCBFFF;
        padding: rem(4) rem(10);
        border-radius: rem(24);
        a {
          text-decoration: none;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          color: $black;
          white-space: nowrap;
        }
        &:hover {
          background-color: rgba($grey-middle-2, 0.7);
        }
      }
    }
  }
}
</style>
