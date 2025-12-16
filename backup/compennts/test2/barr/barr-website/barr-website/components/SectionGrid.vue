<template>
  <div class="b-section component" :class="[ bg ? `background-${ bg }` : '', { 'border' : setBorder }]">
    <div class="b-container">
      <div class="grid-2-noBottom_sm-1">
        <div class="col-4_sm-12">
          <h2 class="section-title" v-html="content.title" />
        </div>
        <div class="col-6_sm-12">
          <p class="section-description paragraph-3">
            {{ content.description }}
          </p>
        </div>
      </div>
      <div class="grid-3_sm-1 contentainer-list">
        <div v-for="(item, key) in content.grid" :key="key" class="col-3_sm-10" :data-push-left="`off-${item.pushLeft}_sm-0`" data-push-right="off-1_sm-0">
          <h3 class="list-title paragraph-2">
            {{ item.title }}
          </h3>
          <p class="list-description paragraph-3">
            {{ item.description }}
          </p>
          <ul v-for="(list, k) in item.lists" :key="k">
            <li class="list-subtitle paragraph-3">
              {{ list.titleList }}
            </li>
            <li v-for="(l, i) in list.list" :key="i" class="list-content paragraph-3">
              {{ l }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SectionGrid',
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

  .section-title {
    // font-weight: 700;
    margin-bottom: var(--space-xs);
  }
  .section-description {
    color: $grey;
    margin-bottom: var(--space-l);
  }

  .contentainer-list {
    ul {
      margin-bottom: var(--space-m);
      &:last-child {
        margin-bottom: 0;
      }
      li {
        padding: rem(2);
      }
    }
    .list-title {
      margin-bottom: var(--space-xs);
      padding-bottom: var(--space-2xs);
      border-bottom: 1px solid $grey-middle;
    }
    .list-description {
      color: $grey;
      margin-bottom: var(--space-m);
    }
    .list-subtitle {
      // font-weight: 500;
      color: $grey;
    }
  }

  &.background-black {
    .section-description {
      color: $grey-middle-0;
    }
    .contentainer-list {
      .list-description,
      .list-subtitle {
        color: $grey-middle-0;
      }
    }
  }
}
</style>
