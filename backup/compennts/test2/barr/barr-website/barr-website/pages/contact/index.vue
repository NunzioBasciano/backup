<template>
  <div class="b-contact">
    <Hero :content="content.hero" />
    <SectionContact
      set-border
      :content="content.contact"
    />
  </div>
</template>

<script>
import head from '@/mixins/head.js'
import Hero from '@/components/Hero'
import SectionContact from '@/components/SectionContact'

export default {
  name: 'ContactPage',
  components: {
    Hero,
    SectionContact
  },
  mixins: [head],
  async asyncData ({ $content }) {
    const content = await $content('contact').fetch()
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
