<template>
  <div class="b-section-contact component" :class="[ bg ? `background-${ bg }` : '', { 'border' : setBorder }]">
    <div class="b-container">
      <div class="grid-2-noBottom_sm-1">
        <div class="col-4_sm-12">
          <h2 :class="[{ 'sticky' : titleSticky }, 'section-title']" v-html="content.title" />
        </div>
        <div v-for="(item, key) in content.grid" :key="key" class="col-3_sm-10" data-push-right="off-1_sm-0">
          <h3 class="list-title paragraph-2" v-html="item.titleSection" />
          <p class="list-description paragraph-3">
            {{ item.description }}
          </p>
        </div>
      </div>
      <div class="grid-3_sm-1 photo-content">
        <div v-for="(photo, key) in content.photos" :key="key" class="col-8_sm-12" data-push-left="off-4_sm-0">
          <Picture :src="photo.images" :sizes="photo.sizes" aspect-ratio="16 / 9" />
        </div>
      </div>
      <div class="grid-3_sm-1 info-content">
        <div class="col-4_sm-12" data-push-left="off-8_sm-0">
          <h3 class="list-title-content paragraph-2" v-html="content.info.titleSection" />
          <p class="list-description-content paragraph-3">
            {{ content.info.description }}
          </p>
          <Link
            :cta="content.info.cta[0]"
            type-component="a"
            external
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Picture from '@/components/UI/Picture'
import Link from '@/components/UI/Link'

export default {
  name: 'SectionContact',
  components: {
    Picture,
    Link
  },
  props: {
    content: {
      type: Object,
      default: null
    },
    bg: {
      type: String,
      default: ''
    },
    setBorder: {
      type: Boolean,
      default: false
    },
    setBottom: {
      type: Boolean,
      default: false
    },
    titleSticky: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    paddingBottom () {
      return this.setBottom ? '' : '-noBottom'
    }
  }
}
</script>

<style lang="scss">
.b-section-contact {
  padding: var(--space-l) 0 0 0;

  &.border {
    padding: var(--space-l) 0;
  }

  .section-title {
    // font-weight: 700;
    margin-bottom: var(--space-xs);
    &.sticky {
      position: sticky;
      top: var(--space-2xl);
    }
  }
  .list-title {
    margin-bottom: var(--space-xs);
    padding-bottom: var(--space-2xs);
    border-bottom: 1px solid $grey;
    a {
      color: $blue;
      text-decoration: none;
    }
  }
  .list-description {
    color: $grey;
    margin-bottom: var(--space-m);
  }

  .photo-content {
    margin-top: var(--space-m);
    margin-bottom: var(--space-m);
  }

  .info-content {
    .list-title-content {
      margin-bottom: var(--space-2xs);
    }
    .list-description-content {
      color: $grey;
      margin-bottom: var(--space-2xs);
    }
  }
}
</style>
