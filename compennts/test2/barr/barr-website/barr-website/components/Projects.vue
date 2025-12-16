<template>
  <div class="b-projects component border" :class="[ bg ? `background-${ bg }` : '']">
    <div class="b-container">
      <h2 v-if="content.title" class="section-title sr-only" v-html="content.title" />
      <div class="grid-3_md-2_sm-1">
        <div v-for="(item, key) in content.grid" :key="key" :class="`col-4${col}_sm-12 content-project`">
          <div v-if="item.soon === true" class="project-soon">
            <Picture :src="item.images" :sizes="item.sizes" class="picture" />
            <h3 v-if="item.title" class="grid-middle title-project paragraph-2" style="margin: 0">
              <span>{{ item.title }}</span>
              <span class="tag paragraph-5">Coming soon</span>
            </h3>
            <p v-if="item.description" class="description-project paragraph-3">
              {{ item.description }}
            </p>
          </div>
          <nuxt-link v-else :to="item.url" :class="item.event">
            <Picture :src="item.images" :sizes="item.sizes" class="picture" />
            <h3 v-if="item.title" class="title-project paragraph-2">
              <span>{{ item.title }}</span>
            </h3>
            <p v-if="item.description" class="description-project paragraph-3">
              {{ item.description }}
            </p>
          </nuxt-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Picture from '@/components/UI/Picture'

export default {
  name: 'Projects',
  components: {
    Picture
  },
  props: {
    content: {
      type: Object,
      default: null
    },
    title: {
      type: String,
      default: ''
    },
    cta: {
      type: String,
      default: '/'
    },
    col: {
      type: String,
      default: ''
    },
    bg: {
      type: String,
      default: ''
    }
  }
}
</script>

<style lang="scss">
.b-projects {
  padding: var(--space-m) 0;
  @media #{$breakpoint-m} {
    padding: var(--space-l) 0;
  }

  .content-title {
    margin-bottom: var(--space-m);
  }
  .content-project {
    margin-bottom: var(--space-m);
  }

  .section-title {
    // font-weight: 700;
    margin-bottom: var(--space-m);
  }

  .project-soon {
    .picture {
      margin-bottom: var(--space-xs);
    }
    .title-project {
      // font-weight: 700;
      color: $black;
    }
    .tag {
      display: inline-flex;
      background-color: $grey-middle-2;
      padding: rem(4) rem(10);
      border-radius: $border-radius;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: $grey;
      // font-weight: 500;
      margin-left: rem(8);
    }
  }

  a {
    text-decoration: none;
    .picture {
      margin-bottom: var(--space-xs);
    }
    .title-project {
      // font-weight: 700;
      color: $black;
    }
    .description-project {
      color: $grey;
    }

    &:hover {
      .title-project {
        span {
          border-bottom: rem(1) solid $black;
        }
      }
    }
  }
}
</style>
