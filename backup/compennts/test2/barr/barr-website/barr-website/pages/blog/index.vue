<template>
  <div class="b-blog component border">
    <Hero :content="blogContent" />
    <div class="b-container">
      <div class="content-posts">
        <div class="grid-2_sm-1">
          <div class="col-4_sm-12">
            <h2 class="sticky section-title">
              Articoli
            </h2>
          </div>
          <div class="col-8_sm-8_xs-12 grid-2_sm-1">
            <div v-for="item in content" :key="item.id" class="col-6_md-12_sm-12">
              <div class="content-post">
                <div class="post-data">
                  {{ item.date }}
                </div>
                <Picture :src="item.images" :sizes="item.sizes" class="picture mb-20" aspect-ratio="2 / 1" />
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
import Picture from '@/components/UI/Picture'

export default {
  name: 'BlogPage',
  components: {
    Hero,
    Link,
    Picture
  },
  async asyncData ({ $content }) {
    const content = await $content('blog').fetch()
    content.sort((a, b) => parseInt(b.id) - parseInt(a.id))
    return {
      content
    }
  },
  data () {
    return {
      constant: constants,
      content: null,
      blogContent: {
        title: 'Blog',
        description: 'Il nostro spazio dedicato alla condivisione di idee innovative,<br /> approfondimenti sul design e sviluppo.'
      }
    }
  },
  head () {
    return {
      title: this.blogContent.title,
      link: [
        { rel: 'canonical', href: this.$config.baseUrl + this.$route.path }
      ]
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
    margin-bottom: var(--space-xs);
    .post-data {
      margin-bottom: var(--space-xs);
      color: $grey-middle-0;
    }
    .title-post {
      margin-bottom: var(--space-xs);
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
    a{
      @include fontsize(var(--step-1), var(--step-4));
    }
  }
}
</style>
