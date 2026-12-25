import {defineField, defineType} from 'sanity'

const seoFields = [
  defineField({
    name: 'title',
    title: 'Browser Tab Title',
    type: 'string',
    validation: (Rule) => Rule.required(),
  }),
  defineField({
    name: 'description',
    title: 'Search Description',
    type: 'text',
    rows: 2,
    description: 'Shown under the page title in search results',
    validation: (Rule) => Rule.max(160).warning('Search engines cut this off around 160 characters'),
  }),
]

const blurb = defineField({name: 'blurb', title: 'Intro Blurb', type: 'string'})

export default defineType({
  name: 'pageCopy',
  title: 'Page Copy',
  type: 'document',
  fields: [
    defineField({name: 'home', title: 'Home', type: 'object', fields: seoFields}),
    defineField({
      name: 'projects',
      title: 'Projects',
      type: 'object',
      fields: [...seoFields, blurb],
    }),
    defineField({
      name: 'experience',
      title: 'Experience',
      type: 'object',
      fields: [
        ...seoFields,
        blurb,
        defineField({name: 'workBlurb', title: 'Work Experience Blurb', type: 'string'}),
        defineField({name: 'campusBlurb', title: 'Campus & Clubs Blurb', type: 'string'}),
      ],
    }),
    defineField({
      name: 'contact',
      title: 'Contact',
      type: 'object',
      fields: [
        ...seoFields,
        blurb,
        defineField({name: 'successMessage', title: 'Message Sent Text', type: 'string'}),
      ],
    }),
    defineField({
      name: 'spotify',
      title: 'Spotify Widget',
      type: 'object',
      fields: [
        defineField({
          name: 'offlineNote',
          title: 'Offline Note',
          type: 'string',
          description: 'Shown when Spotify is unreachable',
        }),
        defineField({
          name: 'topArtistFallback',
          title: 'Top Artist Fallback',
          type: 'string',
          description: 'Shown when Spotify returns no top artist',
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({title: 'Page Copy'}),
  },
})
