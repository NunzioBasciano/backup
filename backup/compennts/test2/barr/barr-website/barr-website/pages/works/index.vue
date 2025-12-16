<template>
  <div class="b-works">
    <Hero :content="content.hero" />
    <Projects
      :content="content.projects"
      col="_md-6"
    />
    <Cta
      set-border
      :content="content.cta"
      bg="white"
    />
  </div>
</template>

<script>
import head from '@/mixins/head.js'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import Cta from '@/components/Cta'

export default {
  name: 'WorksPage',
  components: {
    Hero,
    Projects,
    Cta
  },
  mixins: [head],
  async asyncData ({ $content }) {
    const content = await $content('works').fetch()
    return {
      content
    }
  },
  data () {
    return {
      content: null
    }
  }
}
</script>
