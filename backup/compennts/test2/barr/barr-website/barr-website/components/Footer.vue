<template>
  <div role="contentinfo" class="b-footer component">
    <div class="b-container">
      <div class="grid-3_sm-1">
        <div class="col-4_sm-12">
          <div class="headline" v-html="$t('footer.tagline')" />
          <NewsletterSubscription />
        </div>
        <div class="col-4_sm-6">
          <h3 class="paragraph-5">
            {{ constant.MENU_TITLE }}
          </h3>
          <ul role="list">
            <li v-for="(item, i) in constant.FOOTER" :key="i">
              <nuxt-link :to="item.url" :class="item.event ? item.event : null">
                <span>{{ $t(`footer.${item.label}`) }}</span>
              </nuxt-link>
            </li>
          </ul>
        </div>
        <div class="col-4_sm-6">
          <h3 class="paragraph-5">
            {{ constant.SOCIAL_TITLE }}
          </h3>
          <ul role="list">
            <li v-for="(item, i) in constant.SOCIAL" :key="i">
              <a :href="item.url" target="_blank">
                <span>{{ $t(`footer.${item.label}`) }}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div class="grid-3-reverse-noBottom_sm-1 b-info">
        <div class="col-8-grid-noBottom_sm-12">
          <div class="col-6_sm-12" data-push-left="off-6_sm-0">
            <a :href="constant.COOKIE_POLICY.url" target="_blank" class="paragraph-4">
              <span>{{ $t('footer.cookie_policy') }}</span>
            </a>
            <a :href="constant.PRIVACY_POLICY.url" target="_blank" class="paragraph-4">
              <span>{{ $t('footer.privacy_policy') }}</span>
            </a>
          </div>
        </div>
        <div class="col-4_sm-12">
          <span class="paragraph-4" v-html="constant.BARRSRL" />
          <span class="paragraph-4 legal" v-html="constant.LEGAL" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { constants } from '@/constants/constants.js'
import NewsletterSubscription from '@/components/NewsletterSubscription.vue'

export default {
  name: 'Footer',
  components: {
    NewsletterSubscription
  },
  data () {
    return {
      constant: constants
    }
  }
}
</script>

<style lang="scss" scoped>
.b-footer {
  padding: var(--space-m) 0;
  @media #{$breakpoint-m} {
    padding: var(--space-l) 0;
  }

  .headline {
    // font-weight: 700;
    display: none;
    @media #{$breakpoint-m} {
      display: flex;
    }
  }

  .b-info {
    color: $grey;
    a {
      display: inline-flex;
      color: $grey;
      text-decoration: none;
      margin-bottom: var(--space-xs);
      span {
        border-bottom: rem(1) solid $grey-middle;
      }
    }
    span {
      margin-right: var(--space-xs);
    }
  }

  h3 {
    color: $grey;
    text-transform: uppercase;
    margin-bottom: var(--space-xs);
  }

  ul {
    li {
      a {
        color: $black;
        text-decoration: none;
        @include fontsize(var(--step-0), var(--step-6));
        padding: rem(1) 0;
        &:hover, &.nuxt-link-exact-active {
          span {
            border-bottom: rem(1) solid $black;
          }
        }
      }
    }
  }
}
</style>
