<template>
  <div class="b-single-blog">
    <HeroBlog :content="content" />
    <BlogContent :content="content" />
    <Cta
      v-if="cta.cta"
      set-border
      :content="cta.cta"
      bg="white"
    />
  </div>
</template>

<script>
import HeroBlog from '@/components/HeroBlog'
import BlogContent from '@/components/BlogContent'
import Cta from '@/components/Cta'

export default {
  name: 'BlogSinglePage',
  components: {
    HeroBlog,
    BlogContent,
    Cta
  },
  async asyncData ({ $content, params }) {
    const content = await $content('blog/' + params.slug).fetch()
    const cta = await $content('cta').fetch()

    return {
      content,
      cta
    }
  },
  data () {
    return {
      content: null,
      blogContent: {
        title: 'Blog'
      }
    }
  },
  head () {
    return {
      title: this.content.title,
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: this.content.description
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content: this.content.title
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: this.content.description
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: this.$config.baseUrl + this.$route.path
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website'
        },
        {
          hid: 'og:image',
          property: 'og:image',
          content: this.$config.baseUrl + this.content.image
        },
        {
          hid: 'og:image:alt',
          property: 'og:image:alt',
          content: this.content.title
        },
        {
          hid: 'twitter:title',
          property: 'twitter:title',
          content: this.content.title
        },
        {
          hid: 'twitter-description',
          property: 'twitter:description',
          content: this.content.description
        }
      ],
      link: [
        { rel: 'canonical', href: this.$config.baseUrl + this.$route.path }
      ]
    }
  }
}
</script>

<style lang="scss">
.b-single-blog {
  .content-single-post {
    padding: var(--space-m) 0;
    @media #{$breakpoint-m} {
      padding: var(--space-l) 0;
    }

    .title {
      // font-weight: 700;
      margin-bottom: var(--space-m);
    }
    h4 {
     // font-weight: 700;
      margin-bottom: var(--space-xs);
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

    ul {
      li {
        p {
          em {
            font-style: italic;
            color: $grey;
          }
        }
      }
    }
  }

  pre {
    box-sizing: border-box;
    width: 100%;
    margin: 0;
    overflow: auto;
    overflow-y: hidden;
    font-size: 16px;
    line-height: 24px;
    background: $black;
    color: $grey-middle-2;
    padding: 20px;
    border-radius: $border-radius;
    font-family: monospace;
    margin: 50px 0;
  }

  code {
    background: $grey-middle;
    border-radius: $border-radius;
    padding: 2px 6px;
  }
}
</style>
