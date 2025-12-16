<template>
  <div class="b-section component" :class="[ bg ? `background-${ bg }` : '', { 'border' : setBorder }]">
    <div class="b-container">
      <div class="grid-2-noBottom_sm-1">
        <div class="col-4_sm-12">
          <h2 :class="[{ 'sticky' : titleSticky }, 'section-title']" v-html="content.title" />
        </div>
        <div class="col-8_sm-8_xs-12" :class="`grid${paddingBottom}`">
          <div v-for="(item, key) in content.grid" :key="key" class="col-6_sm-12">
            <template v-if="item.titleSection && item.titleSection !== ''">
              <h3 class="sub-section-title paragraph-2">
                {{ item.titleSection }}
              </h3>
            </template>
            <template v-if="item.image">
              <Picture :src="item.image" :sizes="item.sizes" class="picture mb-20" aspect-ratio="2 / 1" />
            </template>
            <template v-if="item.description">
              <p class="section-content paragraph-3" :class="item.titleSection === '' ? 'padding-top' : ''" v-html="item.description" />
            </template>
            <template v-if="item.cta">
              <Link
                :cta="item.cta[0]"
                :external="item.cta[0].target"
              />
            </template>
          </div>
          <template v-if="content.team">
          <div>
            <h3 class="section-content paragraph-3 col-4_sm-12 mb-0">
              <strong>{{ content.team.title }}</strong>
            </h3>
            <div class="col-12_sm-12 grid-noBottom">
              <div v-for="(item, key) in content.team.grid" :key="key" class="grid-noBottom-col-6_sm-12">
                <Avatar :item="item" />
              </div>
            </div>
          </div>
          </template>
        </div>
      </div>
      <div v-if="content.photos" class="grid-3_sm-1 photo-content">
        <div v-for="(photo, key) in content.photos" :key="key" class="col-4_sm-12">
          <Picture :src="photo.images" :sizes="photo.sizes" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Link from '@/components/UI/Link'
import Picture from '@/components/UI/Picture'
import Avatar from '@/components/UI/Avatar'

export default {
  name: 'Section',
  components: {
    Link,
    Picture,
    Avatar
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

<style lang="scss" scoped>
.b-section {
  padding: var(--space-l) 0 0 0;

  &.border {
    padding: var(--space-l) 0;
  }

  a {
    @include fontsize(var(--step-1), var(--step-4));
  }

  .group-team {
    margin-top: var(--space-m);
  }

  .section-title {
    // font-weight: 700;
    text-wrap: balance;
    margin-bottom: var(--space-l);
    @media #{$breakpoint-m} {
      margin-bottom: var(--space-xs);
    }
    &.sticky {
      position: sticky;
      top: var(--space-2xl);
    }
  }
  .sub-section-title {
    // font-weight: 700;
    margin-bottom: var(--space-xs);
  }
  .section-content {
    color: $grey-500;
    margin-bottom: var(--space-m);
    &.padding-top {
      padding-top: 0;
      @media #{$breakpoint-m} {
        padding-top: rem(40);
      }
    }
    &.mb-0 {
      margin-bottom: 0
    }
  }
  .photo-content {
    margin-top: var(--space-m);
  }
}
</style>
