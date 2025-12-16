<template>
  <div class="b-content-single-project component border">
    <div class="b-container">
      <div class="grid-2-reverse-noBottom_sm-1">
        <div class="col-8_sm-12">
          <div class="content-single-project">
            <nuxt-content :document="content" class="grid" />
          </div>
        </div>
        <div class="col-4_sm-12">
          <div class="sidebar-single-project">
            <ul v-if="content.services">
              <li class="paragraph-2">
                {{ content.services.title }}
              </li>
              <li v-for="(item, key) in content.services.array" :key="key" class="paragraph-4 list-services">
                {{ item }}
              </li>
            </ul>
            <ul v-if="content.activities">
              <li class="paragraph-2">
                {{ content.activities.title }}
              </li>
              <li v-for="(item, key) in content.activities.array" :key="key" class="paragraph-4 list-activities">
                {{ item }}
              </li>
            </ul>
            <ul v-if="content.link">
              <li class="paragraph-2">
                {{ content.link.title }}
              </li>
              <li v-for="(item, key) in content.link.array" :key="key">
                <Link
                  :cta="item.cta"
                  external
                />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Link from '@/components/UI/Link'

export default {
  name: 'ProjectSinglePage',
  components: {
    Link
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
.b-content-single-project {
  .sidebar-single-project {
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
        &.list-services, &.list-activities {
          color: $grey-middle-0;
        }
      }
    }
  }
  .content-single-project {
    padding: var(--space-m) 0;
    @media #{$breakpoint-m} {
      padding: var(--space-l) 0;
    }

    p {
      margin-bottom: var(--space-m);
      @media #{$breakpoint-m} {
        margin-bottom: var(--space-xs);
      }
    }
  }
}
</style>
