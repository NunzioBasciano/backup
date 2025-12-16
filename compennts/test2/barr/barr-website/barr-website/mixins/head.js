export default {
  name: 'HeadContent',
  head () {
    return {
      title: this.content.seo.title,
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: this.content.seo.description
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content: this.content.seo.title
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: this.content.seo.description
        },
        {
          hid: 'og:image',
          property: 'og:image',
          content: this.$config.baseUrl + this.content.image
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
          hid: 'twitter:title',
          property: 'twitter:title',
          content: this.content.seo.title
        },
        {
          hid: 'twitter-description',
          property: 'twitter:description',
          content: this.content.seo.description
        }
      ],
      link: [
        { rel: 'canonical', href: this.$config.baseUrl + this.$route.path }
      ]
    }
  }
}
