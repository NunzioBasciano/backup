<template>
  <div class="b-project">
    <Hero :content="content" />
    <ProjectContent :content="content" />
    <Cta
      v-if="content.cta"
      set-border
      :content="content.cta"
      bg="white"
    />
  </div>
</template>

<script>
import Hero from '@/components/Hero'
import ProjectContent from '@/components/ProjectContent'
import Cta from '@/components/Cta'

export default {
  name: 'ProjectPage',
  components: {
    Hero,
    ProjectContent,
    Cta
  },
  async asyncData ({ $content, params }) {
    const content = await $content('work/' + params.slug).fetch()

    return {
      content
    }
  },
  data () {
    return {
      content: null
    }
  },
  head () {
    return {
      title: this.content.titlePage,
      meta: [
        { hid: 'description', name: 'description', content: this.content.description },
        { hid: 'og:title', property: 'og:title', content: this.content.titlePage },
        { hid: 'og:description', property: 'og:description', content: this.content.description },
        { hid: 'og:url', property: 'og:url', content: this.$config.baseUrl + this.$route.path },
        { hid: 'og:type', property: 'og:type', content: 'website' },
        { hid: 'og:image', property: 'og:image', content: this.$config.baseUrl + this.content.image }
      ],
      link: [
        { rel: 'canonical', href: this.$config.baseUrl + this.$route.path }
      ]
    }
  }
}
</script>
