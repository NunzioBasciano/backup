'use strict';
(self.webpackChunkbarr_storybook = self.webpackChunkbarr_storybook || []).push([
  [303],
  {
    './stories/Button.stories.ts': (
      __unused_webpack_module,
      __webpack_exports__,
      __webpack_require__,
    ) => {
      __webpack_require__.r(__webpack_exports__),
        __webpack_require__.d(__webpack_exports__, {
          Contained: () => Contained,
          Large: () => Large,
          Link: () => Link,
          Outlined: () => Outlined,
          Small: () => Small,
          Text: () => Text,
          __namedExportsOrder: () => __namedExportsOrder,
          default: () => Button_stories,
        });
      var dist = __webpack_require__(
          './node_modules/@storybook/test/dist/index.mjs',
        ),
        jsx_runtime = __webpack_require__(
          './node_modules/next/dist/compiled/react/jsx-runtime.js',
        );
      __webpack_require__('./node_modules/next/dist/compiled/react/index.js');
      const Button = ({
        className,
        children,
        type = 'contained',
        size = 'medium',
        variant = 'primary',
        link,
        onClick,
      }) => {
        var _link_externalLink, _link_externalLink1, _link_externalLink2;
        const primaryColors =
            'contained' === type
              ? 'text-white bg-primary'
              : 'text-primary border-primary',
          secondaryColors =
            'contained' === type
              ? 'text-white bg-black'
              : 'text-black border-black',
          smallSizes = 'text-sm ' + ('link' !== type ? 'px-2 py-0.5' : ''),
          mediumSizes = 'text-base ' + ('link' !== type ? 'px-3 py-1' : ''),
          largeSizes = 'text-lg ' + ('link' !== type ? 'px-4 py-2' : '');
        var _link_externalLink_href;
        return (null == link ||
        null === (_link_externalLink = link.externalLink) ||
        void 0 === _link_externalLink
          ? void 0
          : _link_externalLink.href) ||
          (null == link ? void 0 : link.internalLink) ||
          (null == link ? void 0 : link.customLink)
          ? (0, jsx_runtime.jsx)('a', {
              className: `${className} inline-flex no-underline\n          ${'primary' === variant ? primaryColors : secondaryColors}\n          ${'contained' === type ? 'rounded-md' : ''}\n          ${'outlined' === type ? 'rounded-md border' : ''}\n          ${'text' === type ? 'border-b' : ''}\n          ${'small' === size ? smallSizes : ''}\n          ${'medium' === size ? mediumSizes : ''}\n          ${'large' === size ? largeSizes : ''}\n        `,
              href:
                'external' === link.type
                  ? null !==
                      (_link_externalLink_href =
                        null === (_link_externalLink1 = link.externalLink) ||
                        void 0 === _link_externalLink1
                          ? void 0
                          : _link_externalLink1.href) &&
                    void 0 !== _link_externalLink_href
                    ? _link_externalLink_href
                    : '/'
                  : 'custom' === link.type
                    ? link.customLink
                    : link.internalLink
                      ? `/#${null == link ? void 0 : link.internalLink}`
                      : '/',
              target:
                'external' === link.type &&
                (null === (_link_externalLink2 = link.externalLink) ||
                void 0 === _link_externalLink2
                  ? void 0
                  : _link_externalLink2.blank)
                  ? '_blank'
                  : void 0,
              onClick,
              children,
            })
          : (0, jsx_runtime.jsx)('div', {
              className: `text-black ${className} \n        `,
              onClick,
              children,
            });
      };
      Button.__docgenInfo = {
        description: 'Primary UI component for user interaction',
        methods: [],
        displayName: 'Button',
        props: {
          className: {
            required: !1,
            tsType: {
              name: "ComponentProps['className']",
              raw: "ComponentProps<'div'>['className']",
            },
            description: '',
          },
          children: {
            required: !1,
            tsType: { name: 'ReactReactNode', raw: 'React.ReactNode' },
            description: '',
          },
          type: {
            required: !1,
            tsType: {
              name: 'union',
              raw: "'contained' | 'outlined' | 'text' | 'link'",
              elements: [
                { name: 'literal', value: "'contained'" },
                { name: 'literal', value: "'outlined'" },
                { name: 'literal', value: "'text'" },
                { name: 'literal', value: "'link'" },
              ],
            },
            description: 'Is this the principal call to action on the page?',
            defaultValue: { value: "'contained'", computed: !1 },
          },
          size: {
            required: !1,
            tsType: {
              name: 'union',
              raw: "'small' | 'medium' | 'large'",
              elements: [
                { name: 'literal', value: "'small'" },
                { name: 'literal', value: "'medium'" },
                { name: 'literal', value: "'large'" },
              ],
            },
            description: 'How large should the button be?',
            defaultValue: { value: "'medium'", computed: !1 },
          },
          variant: {
            required: !1,
            tsType: {
              name: 'union',
              raw: "'primary' | 'secondary'",
              elements: [
                { name: 'literal', value: "'primary'" },
                { name: 'literal', value: "'secondary'" },
              ],
            },
            description: 'How large should the button be?',
            defaultValue: { value: "'primary'", computed: !1 },
          },
          link: {
            required: !0,
            tsType: { name: 'signature', raw: "Cta['ctaLink']" },
            description: 'Cta Link Sanity Structure',
          },
          onClick: {
            required: !1,
            tsType: {
              name: 'signature',
              type: 'function',
              raw: '() => void',
              signature: { arguments: [], return: { name: 'void' } },
            },
            description: 'Optional click handler',
          },
        },
      };
      const Button_stories = {
          title: 'Atoms/Button',
          component: Button,
          parameters: { layout: 'centered' },
          tags: ['autodocs'],
          argTypes: {},
          args: { onClick: (0, dist.fn)() },
        },
        Contained = {
          args: {
            children: 'Button',
            link: { type: 'internal', internalLink: '/' },
          },
        },
        Outlined = {
          args: {
            children: 'Button',
            type: 'outlined',
            link: { type: 'internal', internalLink: '/' },
          },
        },
        Text = {
          args: {
            children: 'Button',
            type: 'text',
            link: { type: 'internal', internalLink: '/' },
          },
        },
        Link = {
          args: {
            children: 'Button',
            type: 'link',
            link: { type: 'internal', internalLink: '/' },
          },
        },
        Large = {
          args: {
            size: 'large',
            children: 'Button',
            type: 'contained',
            link: { type: 'internal', internalLink: '/' },
          },
        },
        Small = {
          args: {
            size: 'small',
            children: 'Button',
            type: 'contained',
            link: { type: 'internal', internalLink: '/' },
          },
        },
        __namedExportsOrder = [
          'Contained',
          'Outlined',
          'Text',
          'Link',
          'Large',
          'Small',
        ];
      (Contained.parameters = {
        ...Contained.parameters,
        docs: {
          ...Contained.parameters?.docs,
          source: {
            originalSource:
              "{\n  args: {\n    children: 'Button',\n    link: {\n      type: 'internal',\n      internalLink: '/'\n    }\n  }\n}",
            ...Contained.parameters?.docs?.source,
          },
        },
      }),
        (Outlined.parameters = {
          ...Outlined.parameters,
          docs: {
            ...Outlined.parameters?.docs,
            source: {
              originalSource:
                "{\n  args: {\n    children: 'Button',\n    type: 'outlined',\n    link: {\n      type: 'internal',\n      internalLink: '/'\n    }\n  }\n}",
              ...Outlined.parameters?.docs?.source,
            },
          },
        }),
        (Text.parameters = {
          ...Text.parameters,
          docs: {
            ...Text.parameters?.docs,
            source: {
              originalSource:
                "{\n  args: {\n    children: 'Button',\n    type: 'text',\n    link: {\n      type: 'internal',\n      internalLink: '/'\n    }\n  }\n}",
              ...Text.parameters?.docs?.source,
            },
          },
        }),
        (Link.parameters = {
          ...Link.parameters,
          docs: {
            ...Link.parameters?.docs,
            source: {
              originalSource:
                "{\n  args: {\n    children: 'Button',\n    type: 'link',\n    link: {\n      type: 'internal',\n      internalLink: '/'\n    }\n  }\n}",
              ...Link.parameters?.docs?.source,
            },
          },
        }),
        (Large.parameters = {
          ...Large.parameters,
          docs: {
            ...Large.parameters?.docs,
            source: {
              originalSource:
                "{\n  args: {\n    size: 'large',\n    children: 'Button',\n    type: 'contained',\n    link: {\n      type: 'internal',\n      internalLink: '/'\n    }\n  }\n}",
              ...Large.parameters?.docs?.source,
            },
          },
        }),
        (Small.parameters = {
          ...Small.parameters,
          docs: {
            ...Small.parameters?.docs,
            source: {
              originalSource:
                "{\n  args: {\n    size: 'small',\n    children: 'Button',\n    type: 'contained',\n    link: {\n      type: 'internal',\n      internalLink: '/'\n    }\n  }\n}",
              ...Small.parameters?.docs?.source,
            },
          },
        });
    },
  },
]);
