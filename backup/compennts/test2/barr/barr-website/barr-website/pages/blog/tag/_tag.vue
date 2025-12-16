<template>
  <div class="b-blog component border">
    <Hero :content="blogContent" />
    <div class="b-container">
      <div class="content-posts">
        <div class="grid-2_sm-1">
          <div class="col-4_sm-12">
            <h2 class="sticky section-title">
              Tag: {{ tag }}
            </h2>
          </div>
          <div class="col-6_sm-12 grid-2_sm-1">
            <div v-for="item in content" :key="item.id" class="col-6_md-12_sm-12">
              <div class="content-post">
                <h3 class="title-post paragraph-3">
                  {{ item.title }}
                </h3>
                <Link
                  :cta="{ link: item.path, label: $t('read_more') }"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { constants } from '@/constants/constants.js'
import Hero from '@/components/Hero'
import Link from '@/components/UI/Link'

export default {
  name: 'BlogPage',
  components: {
    Hero,
    Link
  },
  async asyncData ({ $content, params }) {
    const tag = params.tag
    const content = await $content('blog').where({ tags: { $contains: tag } }).fetch()
    return {
      tag,
      content
    }
  },
  data () {
    return {
      constant: constants,
      content: null,
      tag: null,
      blogContent: {
        title: 'Blog'
      }
    }
  }
}
</script>

<style lang="scss">
.b-blog {
  .content-posts {
    padding: var(--space-m) 0;
    @media #{$breakpoint-m} {
      padding: var(--space-l) 0;
    }
  }

  .section-title {
    // font-weight: 700;
    margin-bottom: var(--space-xs);
    &.sticky {
      position: sticky;
      top: var(--space-2xl);
    }
  }

  .content-post {
    margin-bottom: var(--space-m);
    .title-post {
      margin-bottom: var(--space-m);
      a {
        text-decoration: none;
        color: $black;
        &:hover {
          span {
            border-bottom: 1px solid $black;
          }
        }
      }
    }
  }
}
</style>
